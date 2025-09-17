const { usersData } = require('../models/users')

const searchUser = async (req, res) => {
    const { username } = req.params
    try {
        const user = await usersData.findOne({ username })
        if (!user) {
            return res.status(404).json({ message: "User not found" })
        }   
        res.json({ username: user.username })
    } catch (error) {
        res.status(500).json({ message: "Server error" })
    }
}

const addContact = async (req, res) => {
    try {   
        const { currentUser, contactUsername } = req.body
        const user = await usersData.findOne({ username: currentUser })
        if (!user) {
            return res.status(404).json({ message: "Current user not found" })
        }
        if (user.contacts.includes(contactUsername)) {
            return res.status(400).json({ message: "Contact already exists" })
        }
        user.contacts.push(contactUsername)
        await user.save()
        res.status(200).json({ message: "Contact added successfully" })
    }   
    catch (error) {
        res.status(500).json({ message: "Server error" })
    }
}

const getContacts = async (req, res) => {
    try {
        const { currentUser } = req.params
        const user = await usersData.findOne({ username: currentUser })
        if (!user) {
            return res.status(404).json({ message: "User not found" })
        }   
        res.json({ contacts: user.contacts })
    }
    catch (error) {
        res.status(500).json({ message: "Server error" })
    }
}

module.exports = { searchUser, addContact, getContacts }
