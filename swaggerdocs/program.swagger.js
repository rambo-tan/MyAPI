/**
 * @swagger
 * tags:
 *   name: Programs
 *   description: API endpoints for managing programs
 */

/**
 * @swagger
 * /programs:
 *   post:
 *     summary: Create a new program
 *     tags: [Programs]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - programcode
 *               - description
 *             properties:
 *               programcode:
 *                 type: string
 *                 description: Program code
 *               description:
 *                 type: string
 *                 description: Program description
 *           example:
 *             programcode: "CS101"
 *             description: "Introduction to Computer Science"
 *     responses:
 *       201:
 *         description: Program created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 programid:
 *                   type: integer
 *                   description: The ID of the created program
 *                 programcode:
 *                   type: string
 *                 description:
 *                   type: string
 *                 isactive:
 *                   type: boolean
 *             example:
 *               programid: 1
 *               programcode: "CS101"
 *               description: "Introduction to Computer Science"
 *               isactive: true
 *       500:
 *         description: Internal Server Error
 */
