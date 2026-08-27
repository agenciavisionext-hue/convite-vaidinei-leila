-- ==============================================================================
-- SCHEMA SUPABASE: CONVITE DE CASAMENTO VAIDINEI & LEILA
-- Tabela de Confirmações de Presença (RSVP) com Row Level Security (RLS)
-- ==============================================================================

-- 1. Criar a tabela de confirmações
CREATE TABLE IF NOT EXISTS public.rsvp_confirmacoes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nome TEXT NOT NULL,
    whatsapp TEXT NOT NULL,
    email TEXT NULL,
    vai_comparecer BOOLEAN NOT NULL,
    quantidade_pessoas INTEGER NULL,
    acompanhantes TEXT[] NULL,
    observacoes TEXT NULL,
    consentimento BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    
    -- Restrições de integridade
    CONSTRAINT check_quantidade_quando_presente CHECK (
        (vai_comparecer = true AND quantidade_pessoas IS NOT NULL AND quantidade_pessoas >= 1) OR
        (vai_comparecer = false)
    ),
    CONSTRAINT check_consentimento_obrigatorio CHECK (
        consentimento = true
    )
);

-- 2. Comentários da tabela e colunas para documentação
COMMENT ON TABLE public.rsvp_confirmacoes IS 'Armazena as respostas de confirmação de presença (RSVP) do casamento de Vaidinei & Leila';
COMMENT ON COLUMN public.rsvp_confirmacoes.nome IS 'Nome completo do convidado principal';
COMMENT ON COLUMN public.rsvp_confirmacoes.whatsapp IS 'Número de WhatsApp formatado do convidado';
COMMENT ON COLUMN public.rsvp_confirmacoes.vai_comparecer IS 'true se confirmou presença, false se informou ausência';
COMMENT ON COLUMN public.rsvp_confirmacoes.quantidade_pessoas IS 'Quantidade total de pessoas no grupo (convidado + acompanhantes)';
COMMENT ON COLUMN public.rsvp_confirmacoes.acompanhantes IS 'Array com os nomes dos acompanhantes';
COMMENT ON COLUMN public.rsvp_confirmacoes.observacoes IS 'Mensagem de carinho ou restrições alimentares/observações';
COMMENT ON COLUMN public.rsvp_confirmacoes.consentimento IS 'Ciência de uso dos dados para a organização do evento';

-- 3. Habilitar Row Level Security (RLS)
ALTER TABLE public.rsvp_confirmacoes ENABLE ROW LEVEL SECURITY;

-- 4. Política de Segurança: Permitir inserção anônima (INSERT apenas)
-- Visitantes públicos do site podem enviar sua confirmação, mas NÃO podem listar,
-- editar ou excluir respostas de outros convidados.
DROP POLICY IF EXISTS "Permitir insercao anonima de RSVP" ON public.rsvp_confirmacoes;
CREATE POLICY "Permitir insercao anonima de RSVP"
ON public.rsvp_confirmacoes
FOR INSERT
TO anon, authenticated
WITH CHECK (true);

-- 5. Criar índice para consultas administrativas por data e presença
CREATE INDEX IF NOT EXISTS idx_rsvp_created_at ON public.rsvp_confirmacoes (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_rsvp_vai_comparecer ON public.rsvp_confirmacoes (vai_comparecer);
