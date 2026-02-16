import {Pool} from 'pg';    

const config = {
    host: 'localhost',
    port: 5432,
    database: 'freshlychateddb',
    user: 'postgres',
    password: 'password',
};

const pool = new Pool(config);

pool.on('connect', ()=>{
    console.log('Successfully Connected to the database');
})

export default pool; 