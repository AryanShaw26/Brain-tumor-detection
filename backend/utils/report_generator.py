from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer
)

from reportlab.lib.styles import getSampleStyleSheet


def generate_pdf(path, prediction_data):

    pdf = SimpleDocTemplate(path)

    styles = getSampleStyleSheet()

    elements = []

    elements.append(
        Paragraph(
            "Brain Tumor Detection Report",
            styles["Title"]
        )
    )

    elements.append(Spacer(1, 20))

    elements.append(
        Paragraph(
            f"Prediction: {prediction_data['prediction']}",
            styles["Heading2"]
        )
    )

    elements.append(
        Paragraph(
            f"Confidence: {prediction_data['confidence']}%",
            styles["Heading3"]
        )
    )

    pdf.build(elements)