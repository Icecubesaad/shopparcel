const {Pool}=require('pg');
const {initialize}=require('./db');
const {createApp}=require('./app');
async function main(){
 const pool=new Pool({connectionString:process.env.DATABASE_URL});
 await initialize(pool);
 createApp(pool).listen(Number(process.env.PORT||4100),'0.0.0.0',()=>console.log('ShopParcel API ready'));
}
main().catch(error=>{console.error(error);process.exit(1)});
