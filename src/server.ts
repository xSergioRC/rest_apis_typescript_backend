import express from "express";
import router from "./router";
import db from "./config/db";
import colors from "colors";
import cors, {CorsOptions} from 'cors'
import morgan from 'morgan'
import swaggerUi  from "swagger-ui-express";
import swaggerSpec, {swaggerUiOptions} from "./config/swagger";

//Conectar a DB
export async function conectDB() {
    try {
        await db.authenticate()
        db.sync()
        //console.log(colors.bgBlack.blue.bold('Conexion exitosa a la bd'))
    } catch (error) {
        console.log(colors.red.bold('Hubo un error al conectar a la bd'))
    }
}

conectDB()

//Instancia de express
const server = express()

//Permitir conexiones -CORS
const corsOptions: CorsOptions = {
    origin: function(origin, callback ) {
        if(origin === process.env.FRONTEND_URL){
            callback(null, true)
        } else {
            callback(new Error('Error de CORS'))
        }
    }
}
server.use(cors(corsOptions))

//Leer Datos de formularios

server.use(express.json())


server.use(morgan('dev'))


server.use('/api/products', router )


//docs
server.use('/docs', swaggerUi.serve , swaggerUi.setup(swaggerSpec, swaggerUiOptions))

export default server;
