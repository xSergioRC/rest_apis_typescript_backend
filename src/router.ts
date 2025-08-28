import {Router} from 'express'
import {body, param}  from 'express-validator'
import { createProduct, deleteProduct, getProductById, getProducts, updateAvailability, updateProduct } from './handlers/product'
import { handleInputErrors } from './middleware'



const router = Router()
/**
 * @swagger
 * components:
 *      schemas:
 *          Product:
 *              type: object
 *              properties:     
 *                  id:
 *                      type: integer
 *                      description: The product ID
 *                      example: 1
 *                  name:
 *                      type: string
 *                      description: The product name
 *                      example: MySlf YSL
 *                  price:
 *                      type: number
 *                      description: The product price
 *                      example: 3200
 *                  availability:
 *                      type: boolean
 *                      description: The product availability
 *                      example: true
 */

/**
 * @swagger
 * /api/products:
 *      get:
 *          summary: Get a list of products
 *          tags:
 *              - Products
 *          description: Return a list of products
 *          responses: 
 *              200:
 *                  description: Successful response
 *                  content:
 *                      application/json:
 *                          schema:
 *                              type: array
 *                              items:
 *                                  $ref: '#/components/schemas/Product'
 */

/**
 * @swagger
 * /api/products/{id}:
 *      get:
 *          summary: Get a product by ID
 *          tags:
 *              - Products
 *          description: Return product based on its unique ID
 *          parameters:
 *            - in: path
 *              name: id
 *              description: The ID of the product to retrive
 *              required: true
 *              schema:
 *                  type: integer
 *          responses: 
 *              200:
 *                  description: Successful response
 *                  content:
 *                      application/json:
 *                          schema:
 *                              $ref: '#/components/schemas/Product'
 *              400:
 *                  description: Bad Request - Invalid ID
 *              404:
 *                  description: Not found
 */

/**
 * @swagger
 * /api/products:
 *      post:
 *          summary: create a new product
 *          tags:
 *              - Products
 *          description: Return a new record in the database
 *          requestBody:
 *              required: true
 *              content: 
 *                  application/json:
 *                      schema:
 *                          type: object
 *                          properties:
 *                              name:
 *                                  type: string
 *                                  example: Stronger with you intensely
 *                              price:
 *                                  type: number
 *                                  example: 3000
 *          responses:
 *              201:
 *                  description: Successful response
 *                  content:
 *                      application/json:
 *                          schema:
 *                              $ref: '#/components/schemas/Product'
 *              400:
 *                  description: Bad Request - invalid input data
 */

/**
 * @swagger
 * /api/products/{id}:
 *  put:
 *      summary: Update a product with user input
 *      tags:       
 *          - Products
 *      description: Returns the updated product
 *      parameters:
 *          - in: path
 *            name: id
 *            description: The ID of the product to retrive
 *            required: true
 *            schema:
 *              type: integer
 *      requestBody:
 *          required: true
 *          content: 
 *              application/json:
 *                  schema:
 *                      type: object
 *                      properties:
 *                          name:
 *                              type: string
 *                              example: Stronger with you intensely
 *                          price:
 *                              type: number
 *                              example: 3000
 *                          availability:
 *                              type: boolean
 *                              example: true
 *      responses:
 *          200:
 *              description: Successful response
 *              content:
 *                  application/json:
 *                      schema:
 *                          $ref: '#/components/schemas/Product'   
 *          400:
 *              description: Bad Request - invalid input data
 *          404:
 *              description: Product Not Found
 *
 */

/**
 * @swagger
 * /api/products/{id}:
 *  patch:
 *      summary: Update Product availability
 *      tags:   
 *          - Products
 *      description: Return de updated availability
 *      parameters:
 *          - in: path
 *            name: id
 *            description: The ID of the product to retrive
 *            required: true
 *            schema:
 *              type: integer
 *      responses:
 *          200:
 *              description: Successful response
 *              content:
 *                  application/json:
 *                      schema:
 *                          $ref: '#/components/schemas/Product'   
 *          400:
 *              description: Bad Request - invalid ID
 *          404:
 *              description: Product Not Found 
 */

/**
 * @swagger
 * /api/products/{id}: 
 *  delete:
 *      summary: Delete a product by a given ID
 *      tags:   
 *          - Products
 *      description: Return a confirmation message
 *      parameters:
 *          - in: path
 *            name: id
 *            description: The ID of the product to delete
 *            required: true
 *            schema:
 *              type: integer
 *      responses:
 *          200:
 *              description: Successful response
 *              content:
 *                  application/json:
 *                      schema:
 *                          type: string
 *                          value: 'Producto Eliminado'
 *          400:
 *              description: Bad Request - invalid ID
 *          404:
 *              description: Product Not Found 
 */


router.get('/', getProducts)

router.get('/:id',
    param('id').isInt().withMessage('ID no valido'),
    handleInputErrors,
    getProductById
)

router.post('/', 
    //Validacion
    body('name').notEmpty().withMessage("El nombre del producto no puede ir vacio"),
    body('price')
            .isNumeric().withMessage("Valor no valido")
            .notEmpty().withMessage("El precio del producto no puede ir vacio")
            .custom(value => value > 0 ).withMessage("Precio no valido"),
    handleInputErrors,
    createProduct 
)

router.put('/:id', 
    param('id').isInt().withMessage('ID no valido'),
    body('name').notEmpty().withMessage("El nombre del producto no puede ir vacio"),
    body('price')
            .isNumeric().withMessage("Valor no valido")
            .notEmpty().withMessage("El precio del producto no puede ir vacio")
            .custom(value => value > 0 ).withMessage("Precio no valido"),
    body('availability').isBoolean().withMessage('Valor para disponibilidad no valido'),
    handleInputErrors,
    updateProduct
)

router.patch('/:id', 
    param('id').isInt().withMessage('ID no valido'),
    handleInputErrors,
    updateAvailability)

router.delete('/:id', 
    param('id').isInt().withMessage('ID no valido'),
    handleInputErrors,
    deleteProduct
)


export default router