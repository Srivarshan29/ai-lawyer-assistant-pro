import os
from datetime import datetime
from io import BytesIO
from flask import (
    Flask, render_template, request, redirect, url_for,
    send_file, session, flash
)
from flask_sqlalchemy import SQLAlchemy

app = Flask(__name__)
app.config["SECRET_KEY"] = os.getenv("SECRET_KEY", "change-me")
app.config["UPLOAD_FOLDER"] = os.path.join(os.path.dirname(__file__), "uploads")
os.makedirs(app.config["UPLOAD_FOLDER"], exist_ok=True)

app.config["SQLALCHEMY_DATABASE_URI"] = os.getenv(
    "DATABASE_URL", f"sqlite:///{os.path.join(os.path.dirname(__file__), 'legalai.db')}"
)
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False
db = SQLAlchemy(app)

class Client(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(160), nullable=False)
    email = db.Column(db.String(160))
    phone = db.Column(db.String(80))
    notes = db.Column(db.Text)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

with app.app_context():
    db.create_all()

# ---------- Helpers ----------
def allowed_file(filename: str) -> bool:
    return "." in filename and filename.rsplit(".", 1)[1].lower() in {"pdf", "doc", "docx", "txt", "rtf", "png", "jpg", "jpeg"}

def read_uploads():
    files = []
    for fname in sorted(os.listdir(app.config["UPLOAD_FOLDER"])):
        path = os.path.join(app.config["UPLOAD_FOLDER"], fname)
        if os.path.isfile(path):
            files.append({"name": fname, "size": os.path.getsize(path)})
    return files

# ---------- Dashboard ----------
@app.route("/")
def dashboard():
    # demo stats (mock)
    stats = {
        "active_cases": 24,
        "documents_analyzed": 156,
        "research_queries": 89,
        "time_saved": "47h",
    }
    return render_template("dashboard.html", stats=stats)

# ---------- Documents ----------
@app.route("/documents", methods=["GET", "POST"])
def documents():
    if request.method == "POST":
        f = request.files.get("file")
        if not f or f.filename == "":
            flash("No file selected", "error")
            return redirect(url_for("documents"))
        if not allowed_file(f.filename):
            flash("Unsupported file type", "error")
            return redirect(url_for("documents"))
        # Make filename safe and unique
        base = os.path.basename(f.filename).replace(" ", "_")
        name, ext = os.path.splitext(base)
        final = f"{name}_{int(datetime.utcnow().timestamp())}{ext}"
        f.save(os.path.join(app.config["UPLOAD_FOLDER"], final))
        flash("Uploaded successfully", "success")
        return redirect(url_for("documents"))
    files = read_uploads()
    return render_template("documents.html", files=files)

@app.route("/documents/download/<path:fname>")
def download_file(fname):
    path = os.path.join(app.config["UPLOAD_FOLDER"], fname)
    if not os.path.isfile(path):
        flash("File not found", "error")
        return redirect(url_for("documents"))
    return send_file(path, as_attachment=True)

# ---------- Legal Research ----------
@app.route("/research", methods=["GET", "POST"])
def research():
    results = []
    query = ""
    filters = {"jurisdiction": "", "from_date": "", "to_date": "", "type": ""}
    if request.method == "POST":
        query = request.form.get("query", "").strip()
        filters["jurisdiction"] = request.form.get("jurisdiction", "")
        filters["from_date"] = request.form.get("from_date", "")
        filters["to_date"] = request.form.get("to_date", "")
        filters["type"] = request.form.get("type", "")
        # Mock results
        if query:
            results = [
                {
                    "title": "Acme Corp. v. Smith",
                    "citation": "123 F.3d 456 (9th Cir. 2019)",
                    "summary": f"Holding related to '{query}'. Court analyzed contractual obligations and found partial performance.",
                    "relevance": 0.92,
                },
                {
                    "title": "State Statute § 47-120",
                    "citation": "Effective 2020",
                    "summary": "Defines notice requirements and remedies for breach under commercial agreements.",
                    "relevance": 0.81,
                },
            ]
    return render_template("research.html", results=results, query=query, filters=filters)

# ---------- Clients (CRUD) ----------
@app.route("/clients", methods=["GET", "POST"])
def clients():
    if request.method == "POST":
        name = request.form.get("name", "").strip()
        if not name:
            flash("Name is required", "error")
            return redirect(url_for("clients"))
        client = Client(
            name=name,
            email=request.form.get("email", "").strip(),
            phone=request.form.get("phone", "").strip(),
            notes=request.form.get("notes", "").strip(),
        )
        db.session.add(client)
        db.session.commit()
        flash("Client added", "success")
        return redirect(url_for("clients"))
    all_clients = Client.query.order_by(Client.created_at.desc()).all()
    return render_template("clients.html", clients=all_clients)

@app.route("/clients/<int:cid>/delete", methods=["POST"])
def delete_client(cid):
    c = Client.query.get_or_404(cid)
    db.session.delete(c)
    db.session.commit()
    flash("Client deleted", "success")
    return redirect(url_for("clients"))

# ---------- AI Chat (mock) ----------
@app.route("/chat", methods=["GET", "POST"])
def chat():
    if "messages" not in session:
        session["messages"] = []
    if request.method == "POST":
        user_msg = request.form.get("message", "").strip()
        if user_msg:
            session["messages"].append({"role": "user", "content": user_msg})
            # Mock assistant reply
            reply = ("This is a non-lawyer informational response. For the topic "
                     f"'{user_msg}', consider applicable jurisdiction, governing law clauses, "
                     "and recent case law. This is not legal advice.")
            session["messages"].append({"role": "assistant", "content": reply})
            session.modified = True
        return redirect(url_for("chat"))
    return render_template("chat.html", messages=session.get("messages", []))

@app.route("/chat/reset", methods=["POST"])
def reset_chat():
    session["messages"] = []
    return redirect(url_for("chat"))

# ---------- Compliance Check ----------
def compliance_analyze(text: str):
    flags = []
    lower = text.lower()
    score = 0
    rules = {
        "missing privacy policy": ["privacy policy", "data protection"],
        "potentially unfair term": ["sole discretion", "waive all rights", "no liability"],
        "gdpr risk": ["eu resident", "personal data", "gdpr"],
    }
    for label, keywords in rules.items():
        hits = [k for k in keywords if k in lower]
        if hits:
            flags.append({"issue": label, "matches": hits})
            score += 30
    score = max(0, min(100, score))
    return score, flags

@app.route("/compliance", methods=["GET", "POST"])
def compliance():
    text = ""
    result = None
    if request.method == "POST":
        text = request.form.get("text", "")
        score, flags = compliance_analyze(text)
        result = {"risk": score, "flags": flags}
    return render_template("compliance.html", text=text, result=result)

# ---------- Legal Form Generator ----------
TEMPLATES = {
    "nda": {
        "name": "Mutual NDA",
        "fields": ["disclosing_party", "receiving_party", "effective_date", "term_months", "governing_law"],
        "body": (
            "MUTUAL NON-DISCLOSURE AGREEMENT\n\n"
            "This Agreement is made between {{disclosing_party}} and {{receiving_party}} as of {{effective_date}}.\n"
            "The term of confidentiality is {{term_months}} months. This Agreement is governed by the laws of {{governing_law}}.\n"
            "\nDefinition of Confidential Information, obligations, and remedies apply as customary."
        ),
    },
    "services": {
        "name": "Services Agreement",
        "fields": ["client_name", "provider_name", "start_date", "services_desc", "rate"],
        "body": (
            "SERVICES AGREEMENT\n\n"
            "This Agreement is entered by and between {{client_name}} and {{provider_name}} effective {{start_date}}.\n"
            "Services: {{services_desc}}. Compensation: {{rate}}.\n"
            "Includes standard clauses for ownership, confidentiality, and termination."
        ),
    },
    "offer": {
        "name": "Employment Offer Letter",
        "fields": ["candidate_name", "company_name", "title", "start_date", "salary"],
        "body": (
            "OFFER LETTER\n\n"
            "Dear {{candidate_name}}, we are pleased to offer you the position of {{title}} at {{company_name}} starting {{start_date}}.\n"
            "Your salary will be {{salary}} per year. Additional terms are described herein."
        ),
    },
    "lease": {
        "name": "Residential Lease (Basic)",
        "fields": ["landlord", "tenant", "property_address", "start_date", "end_date", "rent"],
        "body": (
            "RESIDENTIAL LEASE\n\n"
            "Landlord: {{landlord}}; Tenant: {{tenant}}.\n"
            "Premises: {{property_address}}.\n"
            "Term: {{start_date}} to {{end_date}}. Rent: {{rent}} per month.\n"
            "Includes basic covenants for maintenance, use, and termination."
        ),
    },
}

def render_template_text(template_key: str, data: dict) -> str:
    spec = TEMPLATES[template_key]
    doc = spec["body"]
    for field in spec["fields"]:
        value = data.get(field, "").strip() or f"<{field}>"
        doc = doc.replace(f"{{{{{field}}}}}", value)
    return doc

@app.route("/forms", methods=["GET", "POST"])
def forms():
    current_key = request.form.get("template", "nda")
    form_data = {}
    output = ""
    filename = request.form.get("filename", "document")

    if request.method == "POST":
        for field in TEMPLATES[current_key]["fields"]:
            form_data[field] = request.form.get(field, "")
        output = render_template_text(current_key, form_data)
        if "download_txt" in request.form:
            buf = BytesIO(output.encode("utf-8"))
            return send_file(
                buf, as_attachment=True, download_name=f"{filename}.txt", mimetype="text/plain"
            )
        if "download_doc" in request.form:
            # simple .doc (text/rtf could be added if desired)
            buf = BytesIO(output.encode("utf-8"))
            return send_file(
                buf, as_attachment=True, download_name=f"{filename}.doc", mimetype="application/msword"
            )

    return render_template(
        "forms.html",
        templates=TEMPLATES, current_key=current_key,
        fields=TEMPLATES[current_key]["fields"],
        form_data=form_data, output=output, filename=filename
    )

# ---------- Pricing ----------
@app.route("/pricing")
def pricing():
    return render_template("pricing.html")

# ---------- Run ----------
if __name__ == "__main__":
    port = int(os.getenv("PORT", "5000"))
    app.run(host="0.0.0.0", port=port, debug=True)
