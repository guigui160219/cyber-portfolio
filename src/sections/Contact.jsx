import React, { useState } from "react";
import { Send, Terminal, ShieldAlert } from "lucide-react";
import FadeIn from "../components/ui/FadeIn";
import emailjs from "@emailjs/browser";

export default function Contact() {
  // Gestion unique de l'état du formulaire via un objet
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("IDLE"); // IDLE, SENDING, SUCCESS, ERROR

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // 2. LA NOUVELLE FONCTION DE TRANSMISSION
  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("SENDING");

    const templateParams = {
      name: formData.name,
      email: formData.email,
      message: formData.message,
    };

    // Envoi via le protocole EmailJS
    emailjs.init(import.meta.env.VITE_EMAILJS_PUBLIC_KEY);
    emailjs
      .send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        templateParams,
      )
      .then((response) => {
        console.log("SUCCESS TRANSMISSION!", response.status, response.text);
        setStatus("SUCCESS");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("IDLE"), 5000);
      })
      .catch((err) => {
        console.error("TRANSMISSION FAILED...", err);
        setStatus("ERROR");
        setTimeout(() => setStatus("IDLE"), 5000);
      });
  };

  return (
    <FadeIn>
      <section
        id="contact"
        className="animate-fade-in-up py-20 border-t border-cyber-grid"
      >
        {/* En-tête de section */}
        <div className="mb-12 font-mono">
          <div className="text-xs text-cyan-400 mb-1 tracking-widest">
            // ESTABLISHING_UPLINK...
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            COM_INTERFACE
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Colonne Gauche : Infos de connexion de routage (40%) */}
          <div className="lg:col-span-5 space-y-6 font-mono text-xs text-gray-500">
            <div className="space-y-4">
              <p className="text-sm text-gray-400 font-sans leading-relaxed">
                Une idée de projet, une infrastructure à optimiser ou une
                opportunité de collaboration en ingénierie logicielle ? Ouvrez
                un canal de communication direct.
              </p>

              <div className="border border-cyber-grid bg-cyber-gray/20 p-4 space-y-3">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-cyan-400" />
                  <span className="text-gray-400 font-bold">
                    NODE_ROUTING_INFO
                  </span>
                </div>
                <div className="space-y-1.5 pl-2 text-[11px]">
                  <p>
                    PING TARGET :{" "}
                    <span className="text-cyan-400">Devillers Guillaume</span>
                  </p>
                  <p>
                    LOCATION :{" "}
                    <span className="text-gray-300">Gosselies, BE</span>
                  </p>
                  <p>
                    PROTOCOLS :{" "}
                    <span className="text-gray-300">HTTPS / MQTT / REST</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-[10px] text-amber-500/80 bg-amber-500/5 border border-amber-500/20 px-3 py-2">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>
                  SECURITY_NOTICE: All transmissions encrypted via end-to-end
                </span>
              </div>
            </div>
          </div>

          {/* Colonne Droite : Formulaire style Console (60%) */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 border border-cyber-grid bg-cyber-gray/30 p-6 relative space-y-6 backdrop-blur-sm"
          >
            {/* Header du formulaire */}
            <div className="flex justify-between border-b border-cyber-grid pb-3 font-mono text-[10px] text-gray-500">
              <span>PACKET_SENDER_v1.0</span>
              <span className="text-cyan-400">STATUS: {status}</span>
            </div>

            {/* Champ : Nom */}
            <div className="space-y-2 font-mono text-xs">
              <label className="text-gray-400 block font-bold">
                input_source_identity :
              </label>
              <div className="flex items-center border border-cyber-grid bg-cyber-bg/50 px-3 focus-within:border-cyan-500/50 transition-colors">
                <span className="text-cyan-500 mr-2">&gt;</span>
                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="YOUR_NAME"
                  className="w-full bg-transparent py-3 text-white placeholder-gray-700 outline-none font-sans text-sm"
                />
              </div>
            </div>

            {/* Champ : Email */}
            <div className="space-y-2 font-mono text-xs">
              <label className="text-gray-400 block font-bold">
                input_source_routing :
              </label>
              <div className="flex items-center border border-cyber-grid bg-cyber-bg/50 px-3 focus-within:border-cyan-500/50 transition-colors">
                <span className="text-cyan-500 mr-2">&gt;</span>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="YOUR_EMAIL_ADDRESS"
                  className="w-full bg-transparent py-3 text-white placeholder-gray-700 outline-none font-sans text-sm"
                />
              </div>
            </div>

            {/* Champ : Message */}
            <div className="space-y-2 font-mono text-xs">
              <label className="text-gray-400 block font-bold">
                input_payload_data :
              </label>
              <div className="flex items-start border border-cyber-grid bg-cyber-bg/50 px-3 py-2 focus-within:border-cyan-500/50 transition-colors">
                <span className="text-cyan-500 mr-2 mt-1">&gt;</span>
                <textarea
                  name="message"
                  required
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="WRITE_TRANSMISSION_PAYLOAD_HERE..."
                  className="w-full bg-transparent py-1 text-white placeholder-gray-700 outline-none font-sans text-sm resize-none"
                />
              </div>
            </div>

            {/* Bouton d'action et feedback */}
            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <button
                type="submit"
                disabled={status === "SENDING"}
                className={`flex items-center justify-center gap-2 font-mono text-xs font-bold px-6 py-3.5 tracking-wider cursor-pointer transition-all duration-150 active:scale-97 ${
                  status === "SENDING"
                    ? "bg-cyber-grid text-gray-500 cursor-not-allowed"
                    : "bg-cyan-500 text-cyber-bg hover:bg-cyan-400"
                }`}
              >
                {status === "SENDING"
                  ? "COMPILING_DATA..."
                  : "EXECUTE_TRANSMISSION"}
                <Send className="w-3.5 h-3.5" />
              </button>

              {status === "SUCCESS" && (
                <div className="font-mono text-[11px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-2">
                  [OK] TRANSMISSION_SUCCESSFUL // PACKET_RECEIVED
                </div>
              )}

              {status === "ERROR" && (
                <div className="font-mono text-[11px] text-red-400 bg-red-500/10 border border-red-500/30 px-3 py-2">
                  [ERR] TRANSMISSION_FAILED // LINK_TIMEOUT
                </div>
              )}
            </div>
          </form>
        </div>
      </section>
    </FadeIn>
  );
}
