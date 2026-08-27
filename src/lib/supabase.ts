import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { RSVPFormData, RSVPRecord } from '../types/rsvp';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Verifica se as credenciais do Supabase estão configuradas
export const isSupabaseConfigured = Boolean(
  supabaseUrl &&
  supabaseAnonKey &&
  supabaseUrl !== 'https://seu-projeto.supabase.co' &&
  !supabaseUrl.includes('seu-projeto')
);

// Inicializa o cliente Supabase se as credenciais existirem
export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

if (!isSupabaseConfigured) {
  console.info(
    '%c[Supabase Demo Mode]%c O Supabase ainda não foi configurado com credenciais válidas. ' +
    'As confirmações de presença serão simuladas e salvas no localStorage durante o desenvolvimento.',
    'background: #C5A880; color: #fff; font-weight: bold; padding: 2px 6px; border-radius: 4px;',
    'color: #566B58;'
  );
}

/**
 * Envia uma confirmação de presença (RSVP).
 * Se o Supabase estiver conectado, insere na tabela 'rsvp_confirmacoes'.
 * Caso contrário, executa em modo de demonstração local com persistência no localStorage.
 */
export async function submitRSVP(formData: RSVPFormData): Promise<{
  success: boolean;
  message: string;
  isDemo?: boolean;
}> {
  const record: RSVPRecord = {
    nome: formData.nome.trim(),
    whatsapp: formData.whatsapp.trim(),
    email: formData.email ? formData.email.trim() : null,
    vai_comparecer: Boolean(formData.vaiComparecer),
    quantidade_pessoas: formData.vaiComparecer ? formData.quantidadePessoas : null,
    acompanhantes:
      formData.vaiComparecer && formData.quantidadePessoas > 1
        ? formData.acompanhantes.filter((n) => n.trim().length > 0)
        : null,
    observacoes: formData.observacoes ? formData.observacoes.trim() : null,
    consentimento: formData.consentimento,
    created_at: new Date().toISOString(),
  };

  // Se Supabase estiver conectado
  if (supabase) {
    try {
      const { error } = await supabase.from('rsvp_confirmacoes').insert([record]);
      if (error) {
        console.error('[Supabase Error]', error);
        throw new Error(error.message || 'Erro ao registrar presença no banco de dados.');
      }
      return {
        success: true,
        message: 'Confirmação registrada com sucesso no banco de dados.',
        isDemo: false,
      };
    } catch (err: unknown) {
      console.error('Falha no envio do RSVP:', err);
      const errorMessage = err instanceof Error ? err.message : 'Erro de conexão.';
      throw new Error(errorMessage);
    }
  }

  // MODO DEMONSTRAÇÃO (Quando ainda não há chaves do Supabase no .env)
  await new Promise((resolve) => setTimeout(resolve, 800)); // Simula latência de rede realista

  try {
    const LOCAL_STORAGE_KEY = 'convite_vaidinei_leila_rsvp_demo';
    const existingData = localStorage.getItem(LOCAL_STORAGE_KEY);
    const list: RSVPRecord[] = existingData ? JSON.parse(existingData) : [];
    record.id = `demo-${Date.now()}`;
    list.push(record);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(list, null, 2));

    console.log('[RSVP Demo LocalStorage Saved]', record);

    return {
      success: true,
      message: 'Confirmação salva com sucesso (Modo Demonstração Local).',
      isDemo: true,
    };
  } catch (error) {
    console.error('Erro ao salvar no localStorage em modo demo:', error);
    return {
      success: true,
      message: 'Confirmação processada em modo demonstração.',
      isDemo: true,
    };
  }
}
