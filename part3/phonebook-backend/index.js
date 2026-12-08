const express = require("express")
const app = express()
const morgan = require('morgan')
const cors = require('cors')

morgan.token('HTTPReq', function (req, res) { 
    return JSON.stringify(req.body)
})

app.use(cors())
app.use(express.static('dist'))
app.use(express.json())
app.use(morgan(':method :url :status :res[content-length] - :response-time ms :HTTPReq'))

let persons = [
    { 
      "id": "1",
      "name": "Arto Hellas", 
      "number": "040-123456"
    },
    { 
      "id": "2",
      "name": "Ada Lovelace", 
      "number": "39-44-5323523"
    },
    { 
      "id": "3",
      "name": "Dan Abramov", 
      "number": "12-43-234345"
    },
    { 
      "id": "4",
      "name": "Mary Poppendieck", 
      "number": "39-23-6423122"
    }
]

const genID = () => {
    const maxID = persons.length > 0 ? Math.max(...persons.map((p) => Number(p.id))) : 0
    return String(maxID + 1)
}

app.get('/', (req, res) => {
    res.send('<h1>Hello</h1><p>checkout the API response: <a href="https://part3-deployment-exercises.onrender.com/api/persons">/api/persons/</a></p>')
})

app.get('/api/persons', (req, res) => {
    res.json(persons)
})

app.get('/api/persons/:id', (req, res) => {
    const id = req.params.id
    const person = persons.find(p => p.id === id)

    if (person) {
        res.json(person)
    } else {
        res.status(404).end()
    }
})

app.post('/api/persons', (req, res) => {
    const body = req.body
    const nameAlreadyExists = persons.find((p) => p.name === body.name)

    // error handling
    if (!body.name) {
        console.log("error: lacks name")
        return res.status(400).json({
            error: "missing name"
        })
    }
    if (nameAlreadyExists) {
        console.log("name already in phonebook. name must be unique")
        return res.status(409).json({
            error: "name already in phonebook. name must be unique"
        })
    }
    if (!body.number) {
        console.log("error: lacks number")
        return res.status(400).json({
            error: "missing phone number"
        })
    }
    
    // adding new entry
    const person = { 
      "id": genID(),
      "name": body.name, 
      "number": body.number
    }

    persons = persons.concat(person)

    res.json(person)
})

app.delete('/api/persons/:id', (req, res) => {
    const id = req.params.id
    persons = persons.filter(p => p.id !== id)

    res.status(204).end()
})

app.get('/info', (req, res) => {
    const phonebookLenght = persons.length
    const currDate = new Date()
    res.send(`
        <p>Phonebook has info for ${phonebookLenght} people<p>
        <p>${currDate}<p>
        `)
})

const unknownEndpoint = (request, response) => {
  response.status(404).send({ error: 'unknown endpoint' })
}

app.use(unknownEndpoint)

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
    console.log(`server running on port ${PORT}`)
})