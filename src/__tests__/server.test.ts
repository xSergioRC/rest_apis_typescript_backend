import {conectDB} from '../server'
import db from '../config/db'



jest.mock('../config/db')

describe('ConnectDB', () => {
    test('Should handle database connection error', async () => {
        jest.spyOn(db, 'authenticate').mockRejectedValueOnce( new Error('Hubo un error al conectar a la bd'))
        const consoleSpy = jest.spyOn(console, 'log')
        await conectDB()

        expect(consoleSpy).toHaveBeenCalledWith(expect.stringContaining('Hubo un error al conectar a la bd'))
    })
})


