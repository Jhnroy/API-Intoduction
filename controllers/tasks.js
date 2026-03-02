const {v4: uuidv4} = require('uuid');
let taskData = require('../data/task-data')



const TaskController = {
    findMany:(req, res) => {
    const {name} = req.query;
    if (name){
        return res.json(taskData.filter((task) => task.name === name))
    }
    res.json(taskData)
    },

    findOne:(req, res) => {
    const { id } = req.params;

    const task = taskData.find((task) => task.id === parseInt(id));
    if (!task) {
        return res.status(404).json({ error: 'Task not found' });
    }   

    res.json({ task });
    },
    create:(req, res) => {
        const payload = req.body;
        if(!payload.title || !payload.description ){
            return res.status(400).json({ error: 'Missing required fields' });
        }
        
        const data = {
            id: uuidv4(),
            title: payload.title,
            description: payload.description,
            status: payload.status || 'pending',
        }

        taskData.push(data);
        res.status(201).json({ data });
    },

    update: (req, res) => {
        const {id} = req.params;
        const payload = req.body;

        const task = taskData.find((task) => task.id === parseInt(id));
        if (!task) {
            return res.status(404).json({ error: 'Task not found' });
        }
        task.title = payload.title || task.title;
        task.description = payload.description || task.description;
        task.status = payload.status || task.status;
       
        res.json({data: req.body});
        console.log(req.body)
        
        
        
    },

    delete: (req, res) => {
        const {id} = req.params;
        const taskIndex = taskData.findIndex((task) => task.id === parseInt(id));
        if (taskIndex === -1) {
            return res.status(404).json({ error: 'Task not found' });
        }
        taskData.splice(taskIndex, 1);

        res.status(204).json();
        res.json({data: req.body});
    }
    
   
      
}


module.exports = TaskController