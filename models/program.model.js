class Program{
    constructor(programid, programcode, description, isactive = true){
        this.programid = programid;
        this.programcode = programcode;
        this.description = description;
        this.isactive = isactive;       
    }

    static Validate(Program){

        if(!Program.programcode || !Program.description ){
            return { valid: false, message: 'Missing required fields' };
        }
    }

}

module.exports = Program;