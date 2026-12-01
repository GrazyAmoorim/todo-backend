const express = require('express');
const cors = require('cors');
const { createClient } = require('@supabase/supabase-js');

const app = express();
app.use(cors());
app.use(express.json());

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

const CORES = ['amarelo', 'rosa', 'azul', 'verde'];

function validar(body, parcial = false) {
  const dados = {};
  if (body.titulo !== undefined || !parcial) {
    const titulo = String(body.titulo || '').trim();
    if (!titulo) return { erro: 'O título é obrigatório.' };
    if (titulo.length > 120) return { erro: 'O título pode ter no máximo 120 caracteres.' };
    dados.titulo = titulo;
  }
  if (body.descricao !== undefined) dados.descricao = String(body.descricao).trim().slice(0, 500);
  if (body.cor !== undefined) {
    if (!CORES.includes(body.cor)) return { erro: 'Cor inválida.' };
    dados.cor = body.cor;
  }
  if (body.concluida !== undefined) dados.concluida = Boolean(body.concluida);
  return { dados };
}

// Teste rápido: abrir a URL do backend no navegador
app.get('/', (req, res) => res.json({ status: 'ok', servico: 'To-Do List API' }));

// READ (listar)
app.get('/tarefas', async (req, res) => {
  const { data, error } = await supabase
    .from('tarefas')
    .select('*')
    .order('criado_em', { ascending: false });
  if (error) return res.status(500).json({ erro: error.message });
  res.json(data);
});

// READ (uma tarefa)
app.get('/tarefas/:id', async (req, res) => {
  const { data, error } = await supabase
    .from('tarefas')
    .select('*')
    .eq('id', req.params.id)
    .single();
  if (error) return res.status(404).json({ erro: 'Tarefa não encontrada.' });
  res.json(data);
});

// CREATE
app.post('/tarefas', async (req, res) => {
  const { dados, erro } = validar(req.body);
  if (erro) return res.status(400).json({ erro });
  const { data, error } = await supabase.from('tarefas').insert(dados).select().single();
  if (error) return res.status(500).json({ erro: error.message });
  res.status(201).json(data);
});

// UPDATE
app.put('/tarefas/:id', async (req, res) => {
  const { dados, erro } = validar(req.body, true);
  if (erro) return res.status(400).json({ erro });
  const { data, error } = await supabase
    .from('tarefas')
    .update(dados)
    .eq('id', req.params.id)
    .select()
    .single();
  if (error) return res.status(500).json({ erro: error.message });
  res.json(data);
});

// DELETE
app.delete('/tarefas/:id', async (req, res) => {
  const { error } = await supabase.from('tarefas').delete().eq('id', req.params.id);
  if (error) return res.status(500).json({ erro: error.message });
  res.status(204).end();
});

module.exports = app;
