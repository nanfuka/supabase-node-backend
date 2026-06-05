require('dotenv').config();
const express = require('express');
const { createClient } = require('@supabase/supabase-js');

const app = express();
app.use(express.json());

// Initialize Supabase Client
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);
app.get('/api/todos', async (req, res) => {
  const { data, error } = await supabase
    .from('todos')
    .select('*');

  if (error) return res.status(400).json({ error: error.message });
  res.json(data);
  console.log(res.json(data))
});

// Route: Add a new todo item
app.post('/api/todos', async (req, res) => {
  const { title } = req.body;
  
  if (!title) return res.status(400).json({ error: 'Title is required' });

  const { data, error } = await supabase
    .from('todos')
    .insert([{ title }])
    .select(); // returns the newly created item

  if (error) return res.status(400).json({ error: error.message });
  res.status(201).json(data[0]);
});

//Route: Get all todos from database
app.get('/api/todos', async (req, res) => {
  const { data, error } = await supabase
    .from('todos')
    .select('*');

  if (error) return res.status(400).json({ error: error.message });
  res.json(data);
});

// Route: Add a new todo item
app.post('/api/todos', async (req, res) => {
  const { title } = req.body;
  
  if (!title) return res.status(400).json({ error: 'Title is required' });

  const { data, error } = await supabase
    .from('todos')
    .insert([{ title }])
    .select(); // returns the newly created item

  if (error) return res.status(400).json({ error: error.message });
  res.status(201).json(data[0]);
});
app.get("/", (req, res) => {
    res.json({
        message: "Hello! API is working 🚀"
    });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
