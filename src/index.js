/* server-side file */

const path = require('path')
const http = require('http')            // require server
const express = require('express')
const socketio = require('socket.io')   // require socket io
const Filter = require('bad-words')     // ignore foul language
const { generateMessage, generateLocationMessage } = require('./utils/messages') //user defined file
const { addUser, removeUser, getUser, getUsersInRoom } = require('./utils/users')

const app = express()
const server = http.createServer(app)   //create new web server
const io = socketio(server)

const port = process.env.PORT || 3000
const publicDirectoryPath = path.join(__dirname, '../public')

app.use(express.static(publicDirectoryPath))

// let count =0;

io.on('connection', (socket) => {       // for connection
    console.log(`New WebSocket Connection`)

    // socket.emit('countUpdated', count)     
    // socket.on ('increment', () => { count++
    //     //socket.emit('countUpdated', count)          // for particular connection
    //     io.emit('countUpdated', count)  })            // for all connection
    
    // socket.emit('message', generateMessage('Welcome!'))  // for single client 
    // socket.broadcast.emit('message', generateMessage('A new user has joined!'))  // send to every one except defined socket

    // socket.on('join', ({ username, room }, callback) => {
    socket.on('join', (options, callback) => {
        // const {error, user} = addUser({id: socket.id, username, room})
        const {error, user} = addUser({id: socket.id, ...options})
        if(error) {
            return callback(error)
        }

        socket.join(user.room)
        socket.emit('message', generateMessage('Admin', 'Welcome!'))  // for single client 
        socket.broadcast.to(user.room).emit('message', generateMessage('Admin', `${user.username} has joined!`))  // send to every one except defined socket
        io.to(user.room).emit('roomData', {
            room: user.room,
            users: getUsersInRoom(user.room)
        })

        callback()  // no arguments means without error

        // socket.emit - (send event to specific client) 
        // io.emit - (send event to every connected client)
        // socket.broadcast.emit - (send event to all clients except specified one)
        // io.to.emit - (send event to all in a specific room)
        // socket.broadcast.to.emit - (send event to all clients except specific one to an specific chat room)

    })

    socket.on ('sendMessage', (message, callback) => {
        const user = getUser(socket.id)
        const filter = new Filter()

        if(filter.isProfane(message)){
            return callback('Profanity is not allowed!') // if errors
        }

        // io.emit('message', generateMessage(message))
        // io.to('Center city').emit('message', generateMessage(message))
        io.to(user.room).emit('message', generateMessage(user.username, message))
        callback()                      // else no errors
    })

    socket.on ('sendLocation', (coords, callback) => {
        const user = getUser(socket.id)
        //google maps location
        // io.emit('locationMessage', generateLocationMessage(`https://google.com/maps?q=${coords.latitude},${coords.longitude}`))
        io.to(user.room).emit('locationMessage', generateLocationMessage(user.username, `https://google.com/maps?q=${coords.latitude},${coords.longitude}`))
        callback()
    })

    socket.on('disconnect', () => {     // for disconnection
        const user = removeUser(socket.id)

        if(user) {
            // io.emit('message', generateMessage('A user has left!'))
            io.to(user.room).emit('message', generateMessage('Admin', `${user.username} has left!`))
            io.to(user.room).emit('roomData', {
                room: user.room,
                users: getUsersInRoom(user.room)
            })
        }
    })
})

server.listen(port, () => {  console.log(`Server is up on port ${port}!`) })