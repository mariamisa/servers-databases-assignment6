const express = require('express');
const router = express.Router();

// access to authors array
const { authors } = require('../data/data');

/**
 * TODO: Use router to define all CRUD operations: 1- get all, 2- get by id, 3- post a new author, 4- update an author, and 5- delete an author.
 *       Make sure to follow best practices as much as you can: use try-catch, use status codes efficiently, 
 *       and use console.log or console.error to print errors.
 *       Make sure to cover the cases of getting, deleting and updating an item that doesn't exist in the array, which should return: not found code (404)
 * 
 *       Follow the same rules of status codes and logic described in books routes. 
 *          
 *       Notice that post request now is a little simpler here. There is no checking of validity of "author_id" value here.
 */
router.get('/', (req, res) => {
	try {
		res.status(200).json(authors)
	} catch (e) {
		console.error(e.message);
		res.sendStatus(500);
	}
})

router.get('/:id', (req, res) => {
	try {
		const id = req.params.id;
		const author = authors.find(el => el.id == id);
		if (!author) {
			return res.sendStatus(404)
		}
		res.status(200).json(author)
	} catch (e) {
		console.error(e.message)
		res.sendStatus(500);
	}
})

router.post('/', (req, res) => {
	try {
		const name = req.body.name;
		if (!name) {
			return res.sendStatus(400)
		}
		authors.push({ id: authors.length + 1, name })
		res.status(201).json({ name })
	} catch (e) {
		console.error(e.message)
		res.sendStatus(500);
	}
})

router.put('/:id', (req, res) => {
	try {
		const id = req.params.id;
		const name = req.body.name;
		if (!id || !name) {
			return res.sendStatus(400)
		}
		const index = authors.findIndex(el => el.id == id);
		if (index === -1) {
			return res.sendStatus(404)
		}
		authors[index].name = name;
		res.status(200).json({ name })
	} catch (e) {
		console.error(e.message)
		res.sendStatus(500);
	}
})

router.delete('/:id', (req, res) => {
	try {
		const id = req.params.id;
		const index = authors.findIndex(el => el.id == id);
		if (index === -1) {
			return res.sendStatus(404)
		}
		authors.splice(index, 1)
		return res.sendStatus(204);
	} catch (e) {
		console.error(e.message)
		res.sendStatus(500);
	}
})

/* TODO: End */
module.exports = router;