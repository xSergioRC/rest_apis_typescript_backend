import request from 'supertest'
import server from '../../server'

describe('POST /api/products', () => {
    test('Should display validation errors', async () => {
        const response = await request(server).post('/api/products').send({})

        //Si se envia vacio de error
        expect(response.status).toBe(400)

        //Que tenga el mensaje de error si va vacio
        expect(response.body).toHaveProperty('errors')

        //Sean 4 errores
        expect(response.body.errors).toHaveLength(4)


        //Contraparte 
        expect(response.status).not.toBe(404)
        expect(response.body.errors).not.toHaveLength(3)
    })

    test('Should validate that the price is greater than 0', async () => {
        const response = await request(server).post('/api/products').send({
            name : "Perfume - Testing",
            price : 0
        })
        expect(response.status).toBe(400)
        expect(response.body).toHaveProperty('errors')
        expect(response.body.errors).toHaveLength(1)

        //Contraparte 
        expect(response.status).not.toBe(404)
        expect(response.body.errors).not.toHaveLength(2)

    })

    test('Should validate that the price is a number and greater than 0', async () => {
        const response = await request(server).post('/api/products').send({
            name : "Perfume - Testing",
            price : "aaa"
        })
        expect(response.status).toBe(400)
        expect(response.body).toHaveProperty('errors')
        expect(response.body.errors).toHaveLength(2)

        //Contraparte 
        expect(response.status).not.toBe(404)
        expect(response.body.errors).not.toHaveLength(3)

    })


    test('Should create a new product', async () => {
        const response = await request(server).post('/api/products').send({
            name : "Perfume - Testing",
            price : 3300
        })
        expect(response.status).toBe(201)
        expect(response.body).toHaveProperty('data')


        expect(response.status).not.toBe(200)
        expect(response.status).not.toBe(404)

        expect(response.body).not.toHaveProperty('errors')


    })
})

describe('GET /api/products', () => {

    test("should check if api/products url exist", async () => {
        const response = await request(server).get('/api/products')
        expect(response.status).not.toBe(404)
    })


    test("GET a JSON response with products", async () => {
        const response = await request(server).get('/api/products')

        expect(response.status).toBe(200)
        expect(response.headers['content-type']).toMatch(/json/)
        expect(response.body).toHaveProperty('data')

        expect(response.body).not.toHaveProperty('errors')
    })
})

describe ('GET /api/products/:id', () => {
    test('Should return a 404 response for a non-existent product', async () => {
        const productId= 100
        const response= await request(server).get(`/api/products/${productId}`)

        expect(response.status).toBe(404)
        expect(response.body).toHaveProperty('error')
        expect(response.body.error).toBe('Producto No Encontrado')
    })

    test('Should check a valid ID in the URL', async () => {
        const response= await request(server).get('/api/products/not-valid-url')
        expect(response.status).toBe(400)
        expect(response.body.errors).toHaveLength(1)
        expect(response.body.errors[0].msg).toBe('ID no valido')
    })


    test('GET a JSON response for a single product', async () => {
        const response = await request(server).get('/api/products/1')
        expect(response.status).toBe(200)
        expect(response.body).toHaveProperty('data')
    })
})

describe('PUT /api/products/:id', () => {
    test('Should check a valid ID in the URL', async () => {
        const response= await request(server).put('/api/products/not-valid-url').send({
            name: "Eros Flame",
            price: 3200,
            availability: true
        })
        expect(response.status).toBe(400)
        expect(response.body.errors).toHaveLength(1)
        expect(response.body.errors[0].msg).toBe('ID no valido')
    })

    test('should display validation error messages when a updating a product', async () => {
        const response = await request(server).put('/api/products/1').send({})

        expect(response.status).toBe(400)
        expect(response.body).toHaveProperty('errors')
        expect(response.body.errors).toBeTruthy()//No se fija en el contenido, solo si tiene algo o no
        expect(response.body.errors).toHaveLength(5)


        expect(response.status).not.toBe(200)
        expect(response.body).not.toHaveProperty('data')
    })

    test('should validate that the price is greater than 0', async () => {
        const response = await request(server).put('/api/products/1').send({
            name: "MYSLF LEParfum YSL",
            price: 0,
            availability: true
        })

        expect(response.status).toBe(400)
        expect(response.body).toHaveProperty('errors')
        expect(response.body.errors).toBeTruthy()//No se fija en el contenido, solo si tiene algo o no
        expect(response.body.errors).toHaveLength(1)
        expect(response.body.errors[0].msg).toBe('Precio no valido')


        expect(response.status).not.toBe(200)
        expect(response.body).not.toHaveProperty('data')
    })

    test('should return a 404 error for a non-existent product', async () => {
        const productId=2000
        const response = await request(server).put(`/api/products/${productId}`).send({
            name: "MYSLF LEParfum YSL",
            price: 200,
            availability: true
        })

        expect(response.status).toBe(404)
        expect(response.body.error).toBe('Producto No Encontrado')


        expect(response.status).not.toBe(200)
        expect(response.body).not.toHaveProperty('data')
    })
    
    test('should update an existing product with valid data', async () => {

        const response = await request(server).put(`/api/products/1`).send({
            name: "MYSLF LEParfum YSL",
            price: 3300,
            availability: true
        })

        expect(response.status).toBe(200)
        expect(response.body).toHaveProperty('data')


        expect(response.status).not.toBe(400)
        expect(response.body).not.toHaveProperty('errors')
    })

})

describe('PATCH /api/products/:id', () => {
    test('should return a 404 response for a non-existe product', async () => {
        const productId= 2000
        const response = await request(server).patch(`/api/products/${productId}`)
        expect(response.status).toBe(404)
        expect(response.body.error).toBe('Producto No Encontrado')

        expect(response.status).not.toBe(200)
        expect(response.body).not.toHaveProperty('data')
    })
    test('should update the product availability', async () => {
        const response = await request(server).patch('/api/products/1')
        
        expect(response.status).toBe(200)
        expect(response.body).toHaveProperty('data')
        expect(response.body.data.availability).toBe(false)

        expect(response.status).not.toBe(400)
        expect(response.status).not.toBe(404)
        expect(response.body).not.toHaveProperty('error')
    })
})

describe('DELETE /api/products/:id',() => {
    test('should check a valid ID', async () => {
        const response = await request(server).delete('/api/products/not-valid')

        expect(response.status).toBe(400)
        expect(response.body).toHaveProperty('errors')
        expect(response.body.errors[0].msg).toBe('ID no valido')
    })

    test('should return a 404 respons for a non-existent product', async () => {
        const productId=2000
        const response = await request(server).delete(`/api/products/${productId}`)

        expect(response.status).toBe(404)
        expect(response.body).toHaveProperty('error')
        expect(response.body.error).toBe('Producto No Encontrado')

        expect(response.status).not.toBe(200)
    })

    test('should delete a product', async () => {
        const response = await request(server).delete('/api/products/1')
        expect(response.status).toBe(200)
        expect(response.body.data).toBe('Producto Eliminado')

        expect(response.status).not.toBe(404)
        expect(response.status).not.toBe(400)
    })
})

