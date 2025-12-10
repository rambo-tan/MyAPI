const client = require('../config/db');
const Program = require('../models/program.model');


const createProgram = async (req, res) => {
    try {

        await client`BEGIN`;

        const program = new Program(
            null,
            req.body.programcode,
            req.body.description
        );

        Program.Validate(program);

        const result = await client
           `SELECT * FROM miniproject_program_create(
                    ${program.programcode}, 
                    ${program.description}
                    ) as id`;

         await client`COMMIT`;

        res.status(201).json({
            id: result[0].id,
            programcode: program.programcode,
            description: program.description,
            isactive: true
        });

    } catch (error) {

        await client`ROLLBACK`;
        res.status(500).json({ 
            error: 'Internal Server Error',
            details: error.message
         });
    }
};


module.exports = {createProgram};