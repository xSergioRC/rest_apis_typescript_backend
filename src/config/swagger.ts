import swaggerJSDoc from "swagger-jsdoc";
import { SwaggerUiOptions } from "swagger-ui-express";


const options: swaggerJSDoc.Options = {
    swaggerDefinition: {
        openapi: '3.0.2',
        tags: [
            {
                name: 'Products',
                description: 'API operations related to products'
            }
        ],
        info: {
            title: 'REST API Node.js / Express / TypeScript',
            version: "1.0.0",
            description: 'API Docs for Products'
        }
    },
    apis: ['./src/router.ts']
}

const swaggerSpec = swaggerJSDoc(options)

const swaggerUiOptions : SwaggerUiOptions = {
    customCss: `
        .swagger-ui .topbar {
            background-color: #000080;
        }
        .topbar-wrapper .link svg {
            display: none; /* Oculta el logo original */
        }
        .topbar-wrapper .link:after {
            content: '<> Sergio RC </>';
            color: white;
            font-size: 18px;
            font-weight: bold;
        }
    `,
    customSiteTitle: 'Documentacion REST API Express / TypeScript'
}
export default swaggerSpec
export {
    swaggerUiOptions
}