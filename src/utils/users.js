const users = []

//  addUser, removeUser, getUser, getUserInRoom

const addUser = ({ id, username, room }) => {
    // Clean data
    username = username.trim().toLowerCase()
    room = room.trim().toLowerCase()

    // Validate data
    if( !username || !room ){
        return { error: 'Username and room are required!' }
    }

    // Check existing user
    const existingUser = users.find((user) => {
        return user.room === room && user.username === username
    })

    // Validate username
    if(existingUser){
        return { error: 'Username is in use!' }
    }

    // Store user
    const user = { id, username, room }
    users.push(user)
    return { user }
}

const removeUser = (id) => {
    const index = users.findIndex((user) => user.id === id)

    //extract item and remove it
    if(index != -1) { return users.splice(index, 1)[0] }
}

const getUser = (id) => {
    return users.find((user) => user.id === id)
}

const getUsersInRoom = (room) => {
    room = room.trim().toLowerCase()
    return users.filter((user) => user.room === room)
}

module.exports = {
    addUser, removeUser, getUser, getUsersInRoom
}

// get users in room
// addUser({ id: 22, username: 'Pragati', room: 'Agra' })
// addUser({ id: 42, username: 'Mona', room: 'Agra' })
// addUser({ id: 32, username: 'Geetishi', room: 'Mumbai' })

// const user = getUser(42)
// const userList = getUsersInRoom('Agra')
// const removeUser = removeUser(22)
// console.log(users)
// console.log(user)
// console.log(userList)
// console.log(removeUser)