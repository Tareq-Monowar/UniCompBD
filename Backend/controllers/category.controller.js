
import pool from '../config/db.js'

// ==========================================
// 1. Get All Categories
// ==========================================

export const getCategories = async (req, res) => {
    try {
        const result = await pool.query(
            `SELECT id, name
             FROM categories
             ORDER BY name ASC`
        )

        return res.status(200).json({
            success: true,
            message: 'Categories fetched successfully',
            total: result.rows.length,
            categories: result.rows
        })
    } catch (error) {
        console.error('Get categories error:', error)

        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        })
    }
}


// ==========================================
// 2. Create Category (Admin)
// ==========================================

export const createCategory = async (req, res) => {
    try {
        const { name } = req.body

        if (!name?.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Category name is required'
            })
        }

        const categoryName = name.trim()

        // Check duplicate category name
        const existingCategory = await pool.query(
            `SELECT id
             FROM categories
             WHERE LOWER(name) = LOWER($1)`,
            [categoryName]
        )

        if (existingCategory.rows.length > 0) {
            return res.status(409).json({
                success: false,
                message: 'This category already exists'
            })
        }

        const result = await pool.query(
            `INSERT INTO categories (name)
             VALUES ($1)
             RETURNING id, name`,
            [categoryName]
        )

        return res.status(201).json({
            success: true,
            message: 'Category created successfully',
            category: result.rows[0]
        })
    } catch (error) {
        console.error('Create category error:', error)

        if (error.code === '23505') {
            return res.status(409).json({
                success: false,
                message: 'This category already exists'
            })
        }

        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        })
    }
}


// ==========================================
// 3. Update Category (Admin)
// ==========================================

export const updateCategory = async (req, res) => {
    try {
        const categoryId = Number(req.params.id)
        const { name } = req.body

        if (!Number.isInteger(categoryId) || categoryId <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid category ID'
            })
        }

        if (!name?.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Category name is required'
            })
        }

        const categoryName = name.trim()

        // Check whether another category has the same name
        const existingCategory = await pool.query(
            `SELECT id
             FROM categories
             WHERE LOWER(name) = LOWER($1)
             AND id != $2`,
            [categoryName, categoryId]
        )

        if (existingCategory.rows.length > 0) {
            return res.status(409).json({
                success: false,
                message: 'Another category already uses this name'
            })
        }

        const result = await pool.query(
            `UPDATE categories
             SET name = $1
             WHERE id = $2
             RETURNING id, name`,
            [categoryName, categoryId]
        )

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Category not found'
            })
        }

        return res.status(200).json({
            success: true,
            message: 'Category updated successfully',
            category: result.rows[0]
        })
    } catch (error) {
        console.error('Update category error:', error)

        if (error.code === '23505') {
            return res.status(409).json({
                success: false,
                message: 'Another category already uses this name'
            })
        }

        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        })
    }
}


// ==========================================
// 4. Delete Category (Admin)
// ==========================================

export const deleteCategory = async (req, res) => {
    try {
        const categoryId = Number(req.params.id)

        if (!Number.isInteger(categoryId) || categoryId <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Invalid category ID'
            })
        }

        const result = await pool.query(
            `DELETE FROM categories
             WHERE id = $1
             RETURNING id, name`,
            [categoryId]
        )

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'Category not found'
            })
        }

        return res.status(200).json({
            success: true,
            message: 'Category deleted successfully',
            category: result.rows[0]
        })
    } catch (error) {
        console.error('Delete category error:', error)

        // Category is referenced by existing events
        if (error.code === '23503') {
            return res.status(409).json({
                success: false,
                message: 'Cannot delete this category because events are using it'
            })
        }

        return res.status(500).json({
            success: false,
            message: 'Internal server error'
        })
    }
}
