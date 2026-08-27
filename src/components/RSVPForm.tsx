import React, { useState } from 'react';
import { EVENT_CONFIG } from '../config/event';
import { submitRSVP } from '../lib/supabase';
import { RSVPFormData } from '../types/rsvp';
import confetti from 'canvas-confetti';
import {
  HeartHandshake,
  CheckCircle2,
  AlertCircle,
  Users,
  Send,
  Loader2,
  CalendarClock,
  Sparkles,
  RotateCcw
} from 'lucide-react';
import '../styles/rsvp-form.css';

export const RSVPForm: React.FC = () => {
  const [formData, setFormData] = useState<RSVPFormData>({
    nome: '',
    whatsapp: '',
    email: '',
    vaiComparecer: null,
    quantidadePessoas: 1,
    acompanhantes: [],
    observacoes: '',
    consentimento: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedStatus, setSubmittedStatus] = useState<{
    success: boolean;
    attending: boolean;
    isDemo?: boolean;
  } | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Máscara brasileira para telefone / WhatsApp: (99) 99999-9999 ou (99) 9999-9999
  const formatWhatsApp = (value: string) => {
    const numbers = value.replace(/\D/g, '').slice(0, 11);
    if (numbers.length <= 2) return numbers;
    if (numbers.length <= 6) return `(${numbers.slice(0, 2)}) ${numbers.slice(2)}`;
    if (numbers.length <= 10) {
      return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 6)}-${numbers.slice(6)}`;
    }
    return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 7)}-${numbers.slice(7, 11)}`;
  };

  const handleWhatsAppChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatWhatsApp(e.target.value);
    setFormData((prev) => ({ ...prev, whatsapp: formatted }));
    if (errors.whatsapp) {
      setErrors((prev) => ({ ...prev, whatsapp: '' }));
    }
  };

  const handlePresenceChange = (attending: boolean) => {
    setFormData((prev) => ({
      ...prev,
      vaiComparecer: attending,
      quantidadePessoas: attending ? (prev.quantidadePessoas >= 1 ? prev.quantidadePessoas : 1) : 0,
      acompanhantes: attending ? prev.acompanhantes : [],
    }));
    if (errors.vaiComparecer) {
      setErrors((prev) => ({ ...prev, vaiComparecer: '' }));
    }
  };

  const handleQuantityChange = (newQty: number) => {
    const qty = Math.max(1, Math.min(10, newQty));
    const currentCompanions = [...formData.acompanhantes];
    
    // Ajusta o tamanho do array de acompanhantes (quantidade - 1)
    const neededCompanions = qty - 1;
    if (neededCompanions > currentCompanions.length) {
      while (currentCompanions.length < neededCompanions) {
        currentCompanions.push('');
      }
    } else if (neededCompanions < currentCompanions.length) {
      currentCompanions.splice(neededCompanions);
    }

    setFormData((prev) => ({
      ...prev,
      quantidadePessoas: qty,
      acompanhantes: currentCompanions,
    }));
  };

  const handleCompanionNameChange = (index: number, name: string) => {
    const updated = [...formData.acompanhantes];
    updated[index] = name;
    setFormData((prev) => ({ ...prev, acompanhantes: updated }));
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.nome.trim() || formData.nome.trim().length < 3) {
      newErrors.nome = 'Por favor, informe seu nome completo.';
    }

    const cleanPhone = formData.whatsapp.replace(/\D/g, '');
    if (!cleanPhone || cleanPhone.length < 10) {
      newErrors.whatsapp = 'Por favor, informe um número de WhatsApp válido com DDD.';
    }

    if (formData.email && formData.email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email.trim())) {
        newErrors.email = 'Informe um endereço de e-mail válido ou deixe em branco.';
      }
    }

    if (formData.vaiComparecer === null) {
      newErrors.vaiComparecer = 'Por favor, informe se você estará presente ou não.';
    }

    if (formData.vaiComparecer === true) {
      if (!formData.quantidadePessoas || formData.quantidadePessoas < 1) {
        newErrors.quantidadePessoas = 'A quantidade mínima de pessoas é 1.';
      }
    }

    if (!formData.consentimento) {
      newErrors.consentimento = 'É necessário concordar com o uso dos dados para organização do evento.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!validateForm()) {
      const firstError = document.querySelector('.form-error');
      if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await submitRSVP(formData);
      if (res.success) {
        setSubmittedStatus({
          success: true,
          attending: Boolean(formData.vaiComparecer),
          isDemo: res.isDemo,
        });

        // Se confirmou presença, lança confetes celebratórios
        if (formData.vaiComparecer) {
          try {
            confetti({
              particleCount: 80,
              spread: 70,
              origin: { y: 0.6 },
              colors: ['#C5A880', '#3D4F40', '#D4AF37', '#FAF8F5'],
            });
          } catch {
            // Ignora se canvas não estiver disponível
          }
        }
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Ocorreu um erro ao enviar sua resposta. Tente novamente.';
      setSubmitError(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      nome: '',
      whatsapp: '',
      email: '',
      vaiComparecer: null,
      quantidadePessoas: 1,
      acompanhantes: [],
      observacoes: '',
      consentimento: false,
    });
    setErrors({});
    setSubmittedStatus(null);
    setSubmitError(null);
  };

  return (
    <section id="rsvp" className="section rsvp-section">
      <div className="container container-narrow">
        <div className="section-header">
          <span className="section-tag">
            <HeartHandshake size={14} className="tag-icon" />
            Confirmação de Presença
          </span>
          <h2 className="section-title">{EVENT_CONFIG.messages.rsvpTitle}</h2>
          <p className="section-subtitle">
            {EVENT_CONFIG.messages.rsvpSubtitle}
          </p>
          <div className="rsvp-deadline-badge">
            <CalendarClock size={16} />
            <span>Prazo limite para confirmação: <strong>{EVENT_CONFIG.dateTime.rsvpDeadline}</strong></span>
          </div>
        </div>

        <div className="rsvp-card card">
          {submittedStatus ? (
            /* TELA DE SUCESSO PÓS-ENVIO */
            <div className="rsvp-success-wrapper animate-fade-in">
              <div className="success-icon-badge">
                <CheckCircle2 size={48} className="success-check-icon" />
              </div>

              <h3 className="success-title">
                {submittedStatus.attending
                  ? 'Presença Confirmada!'
                  : 'Resposta Registrada'}
              </h3>

              <p className="success-message">
                {submittedStatus.attending
                  ? EVENT_CONFIG.messages.rsvpSuccessAttending
                  : EVENT_CONFIG.messages.rsvpSuccessDeclined}
              </p>

              {submittedStatus.attending && (
                <div className="success-details-box">
                  <div className="success-detail-row">
                    <span>Convidado:</span>
                    <strong>{formData.nome}</strong>
                  </div>
                  <div className="success-detail-row">
                    <span>Total de Pessoas:</span>
                    <strong>{formData.quantidadePessoas} {formData.quantidadePessoas === 1 ? 'pessoa' : 'pessoas'}</strong>
                  </div>
                  {formData.acompanhantes.length > 0 && (
                    <div className="success-detail-row">
                      <span>Acompanhantes:</span>
                      <strong>{formData.acompanhantes.filter(Boolean).join(', ')}</strong>
                    </div>
                  )}
                  <div className="success-detail-row">
                    <span>Data do Casamento:</span>
                    <strong>{EVENT_CONFIG.dateTime.dateFormatted} às {EVENT_CONFIG.dateTime.timeFormatted}</strong>
                  </div>
                  <div className="success-detail-row">
                    <span>Local:</span>
                    <strong>{EVENT_CONFIG.venue.name}</strong>
                  </div>
                </div>
              )}

              <div className="success-actions">
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={handleReset}
                >
                  <RotateCcw size={16} />
                  Enviar outra resposta ou corrigir dados
                </button>
              </div>
            </div>
          ) : (
            /* FORMULÁRIO DE PREENCHIMENTO */
            <form onSubmit={handleSubmit} noValidate className="rsvp-form">
              {submitError && (
                <div className="form-submit-error">
                  <AlertCircle size={18} />
                  <span>{submitError}</span>
                </div>
              )}

              {/* 1. Nome Completo */}
              <div className="form-group">
                <label htmlFor="rsvp-nome" className="form-label">
                  Nome completo <span className="required">*</span>
                </label>
                <input
                  id="rsvp-nome"
                  type="text"
                  className={`form-input ${errors.nome ? 'has-error' : ''}`}
                  placeholder="Ex: Pedro Henrique Silva"
                  value={formData.nome}
                  onChange={(e) => {
                    setFormData({ ...formData, nome: e.target.value });
                    if (errors.nome) setErrors({ ...errors, nome: '' });
                  }}
                  autoComplete="name"
                  required
                />
                {errors.nome && <span className="form-error"><AlertCircle size={14} /> {errors.nome}</span>}
              </div>

              {/* 2. WhatsApp */}
              <div className="form-group">
                <label htmlFor="rsvp-whatsapp" className="form-label">
                  WhatsApp com DDD <span className="required">*</span>
                </label>
                <input
                  id="rsvp-whatsapp"
                  type="tel"
                  className={`form-input ${errors.whatsapp ? 'has-error' : ''}`}
                  placeholder="(69) 99999-9999"
                  value={formData.whatsapp}
                  onChange={handleWhatsAppChange}
                  autoComplete="tel"
                  required
                />
                {errors.whatsapp && <span className="form-error"><AlertCircle size={14} /> {errors.whatsapp}</span>}
              </div>

              {/* 3. E-mail (Opcional) */}
              <div className="form-group">
                <label htmlFor="rsvp-email" className="form-label">
                  E-mail <span className="label-optional">(opcional)</span>
                </label>
                <input
                  id="rsvp-email"
                  type="email"
                  className={`form-input ${errors.email ? 'has-error' : ''}`}
                  placeholder="seuemail@exemplo.com"
                  value={formData.email}
                  onChange={(e) => {
                    setFormData({ ...formData, email: e.target.value });
                    if (errors.email) setErrors({ ...errors, email: '' });
                  }}
                  autoComplete="email"
                />
                {errors.email && <span className="form-error"><AlertCircle size={14} /> {errors.email}</span>}
              </div>

              {/* 4. Presença: Você estará conosco? */}
              <div className="form-group">
                <span className="form-label">
                  Você estará conosco? <span className="required">*</span>
                </span>
                <div className="presence-options-grid">
                  <button
                    type="button"
                    className={`presence-option-btn ${
                      formData.vaiComparecer === true ? 'selected active-yes' : ''
                    }`}
                    onClick={() => handlePresenceChange(true)}
                  >
                    <Sparkles size={18} className="option-icon" />
                    <span>Sim, estarei presente</span>
                  </button>

                  <button
                    type="button"
                    className={`presence-option-btn ${
                      formData.vaiComparecer === false ? 'selected active-no' : ''
                    }`}
                    onClick={() => handlePresenceChange(false)}
                  >
                    <span className="option-icon">🕊️</span>
                    <span>Infelizmente não poderei ir</span>
                  </button>
                </div>
                {errors.vaiComparecer && (
                  <span className="form-error"><AlertCircle size={14} /> {errors.vaiComparecer}</span>
                )}
              </div>

              {/* Se CONFIRMOU PRESENÇA: Quantidade e Acompanhantes */}
              {formData.vaiComparecer === true && (
                <div className="attending-fields-wrapper animate-fade-in">
                  {/* 5. Quantidade de Pessoas */}
                  <div className="form-group">
                    <label htmlFor="rsvp-quantidade" className="form-label">
                      <Users size={16} /> Quantidade total de pessoas (incluindo você) <span className="required">*</span>
                    </label>
                    <div className="quantity-stepper">
                      {[1, 2, 3, 4, 5, 6].map((num) => (
                        <button
                          key={num}
                          type="button"
                          className={`stepper-btn ${formData.quantidadePessoas === num ? 'active' : ''}`}
                          onClick={() => handleQuantityChange(num)}
                        >
                          {num}
                        </button>
                      ))}
                    </div>
                    {errors.quantidadePessoas && (
                      <span className="form-error"><AlertCircle size={14} /> {errors.quantidadePessoas}</span>
                    )}
                  </div>

                  {/* 6. Nomes dos Acompanhantes (se quantidade > 1) */}
                  {formData.quantidadePessoas > 1 && (
                    <div className="companions-group animate-fade-in">
                      <label className="form-label">
                        Nome dos acompanhantes ({formData.quantidadePessoas - 1})
                      </label>
                      <div className="companions-inputs-list">
                        {formData.acompanhantes.map((companionName, idx) => (
                          <div key={idx} className="companion-input-item">
                            <span className="companion-idx">#{idx + 1}</span>
                            <input
                              type="text"
                              className="form-input"
                              placeholder={`Nome completo do ${idx + 1}º acompanhante`}
                              value={companionName}
                              onChange={(e) => handleCompanionNameChange(idx, e.target.value)}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* 7. Observações / Recado */}
              <div className="form-group">
                <label htmlFor="rsvp-observacoes" className="form-label">
                  Mensagem ou observações <span className="label-optional">(opcional)</span>
                </label>
                <textarea
                  id="rsvp-observacoes"
                  className="form-textarea"
                  rows={3}
                  placeholder="Deixe uma mensagem de carinho para os noivos ou observações de restrições alimentares..."
                  value={formData.observacoes}
                  onChange={(e) => setFormData({ ...formData, observacoes: e.target.value })}
                />
              </div>

              {/* 8. Checkbox de Consentimento */}
              <div className="form-group consent-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    className="form-checkbox"
                    checked={formData.consentimento}
                    onChange={(e) => {
                      setFormData({ ...formData, consentimento: e.target.checked });
                      if (errors.consentimento) setErrors({ ...errors, consentimento: '' });
                    }}
                  />
                  <span className="checkbox-text">
                    Estou ciente de que as informações fornecidas serão utilizadas exclusivamente para a organização e lista de convidados do casamento. <span className="required">*</span>
                  </span>
                </label>
                {errors.consentimento && (
                  <span className="form-error"><AlertCircle size={14} /> {errors.consentimento}</span>
                )}
              </div>

              {/* Botão de Envio */}
              <div className="rsvp-submit-container">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-primary btn-lg rsvp-submit-btn"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={20} className="spinner-icon" />
                      Enviando confirmação...
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      Enviar Confirmação
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
