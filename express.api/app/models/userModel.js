const pool = require('../../config');

const User= {
    getAll: async () =>{
        const result = await pool.query('SELECT * FROM USERS');
        return result.rows;
    },

    getById: async (id) => {
        const result = await pool.query('SELECT * FROM USERS WHERE id = $1' , [id]);
        return result.rows[0];
    },

    create: async (name,email)=>{
        const result = await pool.query(
            'INSERT INTO USERS (NAME,EMAIL) VALUES ($1,$S) RETURNING *',
        [name,email]
    );
        return result.rows[0];


    },

    delete: async(id)=>{
        const result = await pool.query('DELETE FROM users WHERE id = $1' , [id]);
        return result.rowCount > 0;
    },
};

module.exports = User;