package com.cardiocare.backend.prediction;

import com.cardiocare.backend.pdf.PdfService;
import com.cardiocare.backend.user.User;
import com.cardiocare.backend.user.UserRepository;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import lombok.Data;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.*;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

import java.util.List;
import java.util.Map;
import java.util.HashMap;

@RestController
@RequestMapping("/api/v1/predictions")
public class PredictionController {
    private final PredictionRepository predictions;
    private final UserRepository users;
    private final RestTemplate restTemplate;
    private final PdfService pdfService;
    @Value("${ml.service.url}") private String mlServiceUrl;
    public PredictionController(PredictionRepository predictions, UserRepository users, RestTemplate restTemplate, PdfService pdfService) {
        this.predictions = predictions; this.users = users; this.restTemplate = restTemplate; this.pdfService = pdfService;
    }
    private User authUser(Authentication auth) { return users.findByEmail(auth.getName()).orElseThrow(); }

    @PostMapping("/predict")
    public Prediction predict(@Valid @RequestBody PredictRequest req, Authentication auth) {
        User user = authUser(auth);
        List<Object> features = List.of(req.age, req.sex, req.cp, req.trestbps, req.chol, req.fbs, req.restecg, req.thalach, req.exang, req.oldpeak, req.slope, req.ca, req.thal);
        Map<String, Object> reqMap = new HashMap<>();
        reqMap.put("features", features);
        if (req.ecgImageBase64 != null && !req.ecgImageBase64.isBlank()) {
            reqMap.put("ecgImageBase64", req.ecgImageBase64);
        }
        Map<?, ?> mlResp = restTemplate.postForObject(mlServiceUrl + "/predict", reqMap, Map.class);
        Prediction p = new Prediction();
        p.setUser(user); p.setAge(req.age); p.setSex(req.sex); p.setCp(req.cp); p.setTrestbps(req.trestbps); p.setChol(req.chol); p.setFbs(req.fbs);
        p.setRestecg(req.restecg); p.setThalach(req.thalach); p.setExang(req.exang); p.setOldpeak(req.oldpeak); p.setSlope(req.slope); p.setCa(req.ca); p.setThal(req.thal);
        p.setRiskScore(((Number) mlResp.get("risk_score")).doubleValue());
        p.setRiskLevel(String.valueOf(mlResp.get("risk_level")));
        p.setConfidence(((Number) mlResp.get("confidence")).doubleValue());
        p.setAucRoc(((Number) mlResp.get("auc_roc")).doubleValue());
        return predictions.save(p);
    }

    @GetMapping("/history")
    public Page<Prediction> history(Authentication auth, @RequestParam(defaultValue = "0") int page, @RequestParam(defaultValue = "5") int size) {
        return predictions.findByUserAndDeletedFalseOrderByCreatedAtDesc(authUser(auth), PageRequest.of(page, size));
    }

    @GetMapping("/{id}")
    public Prediction getOne(@PathVariable Long id, Authentication auth) {
        return predictions.findByIdAndUserAndDeletedFalse(id, authUser(auth)).orElseThrow();
    }
    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id, Authentication auth) {
        Prediction p = predictions.findByIdAndUserAndDeletedFalse(id, authUser(auth)).orElseThrow();
        p.setDeleted(true); predictions.save(p); return ResponseEntity.ok(Map.of("deleted", true));
    }

    @GetMapping("/{id}/report")
    public ResponseEntity<byte[]> report(@PathVariable Long id, Authentication auth) {
        Prediction p = predictions.findByIdAndUserAndDeletedFalse(id, authUser(auth)).orElseThrow();
        String advice = p.getRiskScore() < 0.3 ? "Your cardiac risk is low..." : p.getRiskScore() <= 0.7 ? "Consult a cardiologist within 2-4 weeks..." : "Seek immediate medical evaluation.";
        byte[] pdf = pdfService.generate(p, advice);
        return ResponseEntity.ok().contentType(MediaType.APPLICATION_PDF)
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=cardiocare-report-" + id + ".pdf")
                .body(pdf);
    }

    @Data
    public static class PredictRequest {
        @Min(1) @Max(120) Integer age; @Min(0) @Max(1) Integer sex; @Min(0) @Max(3) Integer cp;
        @Min(60) @Max(200) Integer trestbps; @Min(100) @Max(600) Integer chol; @Min(0) @Max(1) Integer fbs;
        @Min(0) @Max(2) Integer restecg; @Min(60) @Max(220) Integer thalach; @Min(0) @Max(1) Integer exang;
        @Min(0) @Max(6) Double oldpeak; @Min(0) @Max(2) Integer slope; @Min(0) @Max(3) Integer ca; @Min(1) @Max(3) Integer thal;
        String ecgImageBase64;
    }
}
