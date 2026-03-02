const TaskController = require('../controllers/tasks');

const Router = require('express').Router();


Router.get('/',  TaskController.findMany);

Router.get('/:id', TaskController.findOne);

Router.post('/', TaskController.create);

Router.put('/:id', TaskController.update);

Router.delete('/:id', TaskController.delete);

module.exports = Router;

