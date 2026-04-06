export const APP = {
  name: 'CardioCare AI',
  tagline: 'Clinical Intelligence Platform',
  disclaimer:
    'CardioCare AI is a decision-support tool and does not replace professional medical diagnosis.',
}

export const ADVICE = {
  low: 'Your cardiac risk is low. Maintain a healthy lifestyle, exercise regularly, eat a balanced diet, and schedule annual check-ups with your GP.',
  medium:
    'Consult a cardiologist within 2-4 weeks. Reduce saturated fats, aim for 150 min aerobic exercise weekly, monitor blood pressure daily.',
  high: 'Seek immediate medical evaluation. Contact a cardiologist urgently. Avoid strenuous activity and follow prescribed medication strictly.',
}

export const FAQ = [
  { q: 'How accurate is CardioCare AI?', a: 'The model is validated at 94.2% accuracy on a clinical dataset.' },
  { q: 'Is this a medical diagnosis?', a: 'No. This is clinical decision support and not a diagnosis.' },
  { q: 'How fast are results generated?', a: 'Most predictions are returned in under two seconds.' },
  { q: 'Can I download a report?', a: 'Yes, each saved prediction can be exported as a PDF report.' },
]
