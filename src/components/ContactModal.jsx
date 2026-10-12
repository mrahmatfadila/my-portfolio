import React, { useState, useEffect } from "react";
import { X, Send, CheckCircle2, MessageCircle, Mail, Loader2, AlertCircle } from "lucide-react";
import { portfolioData } from "../data/portfolioData";

export default function ContactModal({ isOpen, onClose, initialService = "Network & SysAdmin" }) {
  const { personal } = portfolioData;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: initialService,
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error' | null

  useEffect(() => {
    if (initialService) {
      setFormData((prev) => ({ ...prev, service: initialService }));
    }
  }, [initialService, isOpen]);

  if (!isOpen) return null;

  const servicesList = [
    "Pembuatan Website (Perusahaan & Custom Project)",
    "Mobile Application Development",
    "Desktop Application Development",
    "Konfigurasi Server & Cloud Infrastructure",
    "IT Consultant & Infrastructure Solutions",
    "Android TV / IPTV Hospitality Setup",
    "General IT Consultation / Hiring Inquiry",
  ];

  // Helper to construct formatted text
  const getFormattedMessage = () => {
    return `Halo Rahmat, saya ${formData.name || "Klien"}.\n\nSaya tertarik dengan layanan: *${formData.service}*\nEmail: ${formData.email || "-"}\nNo. HP: ${formData.phone || "-"}\n\nDetail Kebutuhan/Proyek:\n${formData.message || "Saya ingin berdiskusi mengenai proyek / kebutuhan IT."}`;
  };

  // WhatsApp Sender
  const handleSendWhatsApp = () => {
    const rawNumber = personal.whatsappNumber || "6281234567890";
    const cleanNumber = rawNumber.replace(/[^0-9]/g, "");
    const encodedText = encodeURIComponent(getFormattedMessage());
    window.open(`https://wa.me/${cleanNumber}?text=${encodedText}`, "_blank");
  };

  // Email Direct Sender (Mailto)
  const handleSendEmail = () => {
    const targetEmail = personal.email || "m.rahmatfadila@gmail.com";
    const subject = encodeURIComponent(`[Inquiry Portfolio] ${formData.service} - dari ${formData.name || "Partner"}`);
    const body = encodeURIComponent(
      `Halo Muhamad Rahmat Fadila,\n\nNama: ${formData.name}\nEmail: ${formData.email}\nNo. HP/WA: ${formData.phone || "-"}\nLayanan: ${formData.service}\n\nDetail Kebutuhan/Proyek:\n${formData.message}\n\nSalam,\n${formData.name}`
    );
    window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;
  };

  // Form Submit Handler (Automated API + Fallback)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    // If Web3Forms access key is configured, send directly via API
    if (personal.web3FormsAccessKey && personal.web3FormsAccessKey.trim() !== "") {
      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: personal.web3FormsAccessKey,
            subject: `[Portfolio Inquiry] ${formData.service} from ${formData.name}`,
            from_name: formData.name,
            email: formData.email,
            phone: formData.phone,
            service: formData.service,
            message: formData.message,
          }),
        });

        const result = await response.json();
        if (result.success) {
          setSubmitStatus("success");
        } else {
          // If API key invalid, fallback to mailto + WhatsApp
          handleSendEmail();
          setSubmitStatus("success");
        }
      } catch (err) {
        handleSendEmail();
        setSubmitStatus("success");
      }
    } else {
      // Direct instant connection via email & WhatsApp
      handleSendEmail();
      setSubmitStatus("success");
    }

    setIsSubmitting(false);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
          <X size={20} />
        </button>

        {submitStatus === "success" ? (
          <div className="modal-success-state">
            <CheckCircle2 size={56} color="#10B981" />
            <h3 className="modal-title font-serif">Pesan Berhasil Diproses!</h3>
            <p className="modal-desc">
              Terima kasih, <strong>{formData.name || "Bapak/Ibu"}</strong>. Pesan mengenai layanan{" "}
              <strong>{formData.service}</strong> telah disiapkan untuk dikirim ke email Rahmat.
            </p>

            <div style={{ marginTop: "16px", display: "flex", flexDirection: "column", gap: "10px", width: "100%" }}>
              <button
                type="button"
                onClick={handleSendWhatsApp}
                className="btn-primary"
                style={{ padding: "12px", fontSize: "0.9rem", background: "#25D366", borderColor: "#25D366", gap: "8px" }}
              >
                <MessageCircle size={18} />
                <span>Kirimkan Juga Salinan via WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setSubmitStatus(null);
                  onClose();
                }}
                className="btn-secondary"
                style={{ padding: "11px", fontSize: "0.88rem" }}
              >
                <span>Selesai & Tutup</span>
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="pill-badge">
              <span>GET IN TOUCH</span>
            </div>
            <h3 className="modal-title font-serif">Let's Connect & Collaborate</h3>
            <p className="modal-desc">
              Punya kebutuhan infrastruktur IT, instalasi jaringan, atau pengembangan web/mobile? Silakan isi formulir di bawah ini.
            </p>

            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-group">
                <label htmlFor="name">Your Name / Nama Lengkap</label>
                <input
                  id="name"
                  type="text"
                  required
                  placeholder="e.g. Budi Santoso / HR Manager"
                  className="form-input"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="form-row-2col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    id="email"
                    type="email"
                    required
                    placeholder="budi@example.com"
                    className="form-input"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">WhatsApp / No. HP (Optional)</label>
                  <input
                    id="phone"
                    type="tel"
                    placeholder="0812xxxxxxx"
                    className="form-input"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="service">Interested Service / Layanan yang Dibutuhkan</label>
                <select
                  id="service"
                  className="form-input"
                  value={formData.service}
                  onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                  style={{ cursor: "pointer" }}
                >
                  {servicesList.map((srv, idx) => (
                    <option key={idx} value={srv}>
                      {srv}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="message">Project / Inquiry Details</label>
                <textarea
                  id="message"
                  required
                  rows="3"
                  placeholder="Jelaskan kebutuhan jaringan, IT support, perbaikan CCTV/POS/EDC, atau proyek aplikasi yang ingin dikembangkan..."
                  className="form-textarea"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                ></textarea>
              </div>

              <div className="modal-btn-group" style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "14px" }}>
                {/* Main Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary modal-submit-btn"
                  style={{ opacity: isSubmitting ? 0.7 : 1 }}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      <span>Mengirim Pesan...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send size={15} />
                    </>
                  )}
                </button>

                {/* Instant 1-Click Action Buttons */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                  <button
                    type="button"
                    onClick={handleSendWhatsApp}
                    className="btn-secondary"
                    style={{ fontSize: "0.84rem", padding: "10px 14px", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "6px" }}
                    title="Kirim pesan langsung ke WhatsApp Rahmat"
                  >
                    <MessageCircle size={15} color="#25D366" />
                    <span>via WhatsApp</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleSendEmail}
                    className="btn-secondary"
                    style={{ fontSize: "0.84rem", padding: "10px 14px", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "6px" }}
                    title="Kirim langsung ke Email Rahmat"
                  >
                    <Mail size={15} color="#D96A43" />
                    <span>via Email</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
