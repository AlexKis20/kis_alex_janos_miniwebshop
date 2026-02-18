const express = require('express');
const app = express();
const mysql = require('mysql2');

const PORT = 3000;
const host = 'localhost'; 

// Beállítjuk a JSON-ben érkező adatok kezelését
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//kapcsolat beállítása az adatbázissal 
const conn = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'mini_webshop',
    timezone: 'Z'
})

// Alap route
app.get('/', (req, res) => {
  res.send('Node.js szerver működik!');
});

// összes termék lekérdezése
app.get('/products', (req, res) => {
    conn.query('SELECT * FROM products', (err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).json({ error: 'Hiba a lekérdezés során!' });
        }

        if (result.length === 0) {
            return res.status(404).json({ error: 'Nem található!' });
        }

        return res.status(200).json(result);
    });
});

app.post('/termekfel',(req,res)=>{
    const {name,price,category,inStock} = req.body   
    if (!name || !price || !category || inStock === undefined){
        return res.status(400).json({error:"Nagy Hiba!"})
    }
    conn.query('INSERT INTO products (id,name,price,category,inStock) VALUES (NULL,?,?,?,?)',
    [name,price,category,inStock], (err,result)=>{
        if (err){
            return res.status(500).json({error:"Hiba!"})
        }
        console.log(result)
        return res.status(201).json({
            message: "Sikeres adatfelvétel"
        })
    })
});


app.put('/termek/:id',(req,res)=>{
    const id=Number(req.params.id)
    const {name,price,category,inStock} = req.body

    if (isNaN(id) || id<=0){
        return res.status(400).json({error:"Hiba az id-val!"})
    }
    if (!name || !price || !category || inStock === undefined){
        return res.status(400).json({error:"Nagy Hiba!"})
    }
    const sql='UPDATE products SET name=?, price=?, category=?, inStock=? WHERE id=?'
    conn.query(sql,[name,price,category,inStock,id], (err,result)=>{
        if (err){
            return res.status(500).json({error:"Hiba!"})
        }
        if (result.affectedRows===0){
            return res.status(404).json({error:"Nincs ilyen termék!"})
        }
        console.log(result)
        return res.status(200).json({
            message: "Sikeres adatfelvétel"

        })
    })
});


app.delete('/termek/:id',(req,res)=>{
    const id=Number(req.params.id)
     
    if (isNaN(id) || id<=0){
        return res.status(400).json({error:"Hiba az id-val!"})
    }

    const sql='DELETE FROM products WHERE id=?'
    conn.query(sql,[id], (err,result)=>{
        if (err){
            return res.status(500).json({error:"Hiba!"})
        }
        if (result.affectedRows===0){
            return res.status(404).json({error:"Nincs ilyen termék!"})
        }
        console.log(result)
        return res.status(200).json({
            message: "Sikeres törlés"
            
        })
    })
});


// Szerver indítása
app.listen(PORT, () => {
    console.log(`Szerver fut: http://${host}:${PORT}`);
  });