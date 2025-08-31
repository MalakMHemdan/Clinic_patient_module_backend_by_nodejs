const express = require('express');
const router = express.Router();
const doctorController = require('../controllers/doctorController');

/**
 * @swagger
 * tags:
 *   name: Doctors
 *   description: Manage doctor and clinic data
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     Doctor:
 *       type: object
 *       required:
 *         - name
 *         - clinic
 *         - available
 *         - timeSlots
 *         - price
 *       properties:
 *         id:
 *           type: string
 *           description: Auto-generated ID for the doctor
 *         name:
 *           type: string
 *           description: Doctor's name
 *         clinic:
 *           type: string
 *           enum: [Dental, Dermatology, Neurology, Orthopedics, Gynecology, Urology, Ophthalmology, ENT, General]
 *           description: Clinic specialty
 *         available:
 *           type: boolean
 *           description: Availability status
 *         timeSlots:
 *           type: array
 *           items:
 *             type: string
 *           description: Available time slots
 *         price:
 *           type: number
 *           description: Consultation price
 *       example:
 *         id: 65a1f2b3c4d5e6f7g8h9i0j
 *         name: Dr. Ahmed Mohamed
 *         clinic: Dental
 *         available: true
 *         timeSlots: ["10:00 AM - 12:00 PM", "02:00 PM - 04:00 PM"]
 *         price: 200
 */

/**
 * @swagger
 * /api/doctors:
 *   get:
 *     summary: Retrieve all doctors
 *     tags: [Doctors]
 *     responses:
 *       200:
 *         description: List of doctors
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Doctor'
 *       500:
 *         description: Server error
 */
router.get('/', doctorController.getAllDoctors);

/**
 * @swagger
 * /api/doctors/search:
 *   get:
 *     summary: Search for doctors
 *     tags: [Doctors]
 *     parameters:
 *       - in: query
 *         name: name
 *         schema:
 *           type: string
 *         description: Doctor's name (partial or full)
 *       - in: query
 *         name: clinic
 *         schema:
 *           type: string
 *           enum: [Dental, Dermatology, Neurology, Orthopedics, Gynecology, Urology, Ophthalmology, ENT, General]
 *         description: Clinic specialty
 *     responses:
 *       200:
 *         description: Search results
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Doctor'
 *       400:
 *         description: Invalid search parameters
 *       404:
 *         description: No results found
 */
router.get('/search', doctorController.searchDoctors);

/**
 * @swagger
 * /api/doctors:
 *   post:
 *     summary: Add a new doctor (admin only)
 *     tags: [Doctors]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Doctor'
 *     responses:
 *       201:
 *         description: Doctor created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Doctor'
 *       400:
 *         description: Invalid doctor data
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.post('/', doctorController.createDoctor);

/**
 * @swagger
 * /api/doctors/{id}:
 *   delete:
 *     summary: Delete a doctor (admin only)
 *     tags: [Doctors]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Doctor ID
 *     responses:
 *       200:
 *         description: Doctor deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 deletedDoctor:
 *                   $ref: '#/components/schemas/Doctor'
 *       400:
 *         description: Cannot delete doctor with appointments
 *       404:
 *         description: Doctor not found
 *       401:
 *         description: Unauthorized
 *       500:
 *         description: Server error
 */
router.delete('/:id', doctorController.deleteDoctor);

module.exports = router;