/* client-side file */

const socket = io()
// socket.on('countUpdated', (count) => {console.log('The count has been updated: ', count)})

//Elements
const $messageForm = document.querySelector('#message-form')
const $messageFormInput = document.querySelector('input')
const $messageFormButton = document.querySelector('button')
const $sendLocationButton = document.querySelector('#send-location')
const $messages = document.querySelector('#messages')

// Templates
const messageTemplate = document.querySelector('#message-template').innerHTML   // to render html correctly
const locationMessageTemplate = document.querySelector('#location-message-template').innerHTML
const sidebarTemplate = document.querySelector('#sidebar-template').innerHTML

//Options
const { username, room } = Qs.parse(location.search, {ignoreQueryPrefix: true})
const autoscroll = () => {
    // new message element
    const $newMessage = $messages.lastElementChild

    // height of the new message
    const newMessageStyle = getComputedStyle($newMessage)
    const newMessageMargin = parseInt(newMessageStyle.marginBottom)
    const newMessageHeight = $newMessage.offsetHeight + newMessageMargin

    // visible height
    const visibleHeight = $messages.offsetHeight

    // height of message container
    const containerHeight = $messages.scrollHeight

    // how far have i scrolled
    const scrollOffset = $messages.scrollTop + visibleHeight

    if(containerHeight - newMessageHeight <= scrollOffset){
        $messages.scrollTop = $messages.scrollHeight
    }
}

socket.on('message', (message) => {                         // here message is an object
    console.log(message) 
    const html = Mustache.render(messageTemplate, {         // store rendering(dynamic) html
        username: message.username,
        message: message.text,
        // createdAt: message.createdAt
        createdAt: moment(message.createdAt).format('h:mm a')    // human readable number pattern (time stamps))
    })               
    $messages.insertAdjacentHTML('beforeend', html)         // enter other html other than basic html
    autoscroll()
})

socket.on('locationMessage', (message) => { 
    console.log(message)
    const html = Mustache.render(locationMessageTemplate, {
        username: message.username,
        url: message.url,
        createdAt: moment(message.createdAt).format('h:mm a')
    })
    $messages.insertAdjacentHTML('beforeend', html)
    autoscroll()
})

socket.on('roomData', ({room, users}) => {
    // console.log(room)
    // console.log(users)
    const html = Mustache.render(sidebarTemplate, {
        room,
        users
    })
    document.querySelector('#sidebar').innerHTML = html
})

// document.querySelector('#increment').addEventListener('click', () => {socket.emit('increment')})

$messageForm.addEventListener('submit', (e) => {
    e.preventDefault()
    $messageFormButton.setAttribute('disabled', 'disabled') //disable
    
    const message = e.target.elements.message.value
    socket.emit('sendMessage', message, (error) => {
        // console.log('The message was delivered!', message)
        $messageFormButton.removeAttribute('disabled')      // enable
        $messageFormInput.value = ''
        $messageFormInput.focus()
        
        if(error) { return console.log(error) }
        console.log('Message delivered!')
    })
})

$sendLocationButton.addEventListener('click', (e) => {
    if(!navigator.geolocation) { return alert("Geo location is not suppoted by your browser"); }
    $sendLocationButton.setAttribute('disabled', 'disabled')  

    navigator.geolocation.getCurrentPosition((position) => {
        // console.log(position);
        socket.emit('sendLocation', {
            latitude: position.coords.latitude, 
            longitude: position.coords.longitude
        }, () => { 
            $sendLocationButton.removeAttribute('disabled') 
            console.log('Location shared!'); 
        })
    })
})

// server listen to
socket.emit('join', { username, room }, (error) => {
     // if user name is already taken
    if(error){                 
        alert(error)            
        location.href = '/'
    }
})                     