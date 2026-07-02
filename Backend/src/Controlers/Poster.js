const Connection = require("../config/SQLConnection");


// create categary 

const PosterHome = async (req, res) => {
    try {

        console.log("PosterHome function called");


        res.send({
            success: true,
            message: "The poster is Here",

            reply: [
                {
                    "title": "modern minimalistic UI",
                    "thoughtHead": "The image is inspired by modern minimalistic UI design.",
                    "thought": "The image is inspired by modern minimalistic UI design.",
                    "image": "https://assets.market-storefront.envato-static.com/storefront/assets/elements-banner-panels/codecanyon-3c11510187786083491c71c8ab4015645d52ef55079c53583d3003f6343f85b7.png",
                    "description": "The image is inspired by modern minimalistic UI design And dxxcfgvhbj.",

                },

                {
                    "title": "Across Web Templates",
                    "description": "The world's broadest stock catalog with purpose-built AI and modern Tool",
                    "thought": "Across Web Templates, Stock Video, Creative Assets and more.",
                    "image": "https://assets.market-storefront.envato-static.com/storefront/assets/elements-banner-panels/codecanyon-3c11510187786083491c71c8ab4015645d52ef55079c53583d3003f6343f85b7.png"
                },

                {
                    "title": "The image focuses",
                    "description": "The world's broadest stock catalog with purpose-built AI.",
                    "thought": "The image focuses on a clean and elegant marketplace layout.",
                    "image": "https://assets.market-storefront.envato-static.com/storefront/assets/elements-banner-panels/codecanyon-3c11510187786083491c71c8ab4015645d52ef55079c53583d3003f6343f85b7.png"
                },
                {
                    "title": "digital product homepage.",
                    "description": "The world's broadest stock catalog with purpose-built AI.",
                    "thought": "The image showcases a premium digital product homepage.",
                    "image": "https://assets.market-storefront.envato-static.com/storefront/assets/elements-banner-panels/codecanyon-3c11510187786083491c71c8ab4015645d52ef55079c53583d3003f6343f85b7.png"
                },
                {
                    "title": "responsive product listing page.",
                    "description": "The world's broadest stock catalog with purpose-built AI.",
                    "thought": "The image highlights a responsive product listing page.",
                    "image": "https://assets.market-storefront.envato-static.com/storefront/assets/elements-banner-panels/codecanyon-3c11510187786083491c71c8ab4015645d52ef55079c53583d3003f6343f85b7.png"
                },
                {
                    "title": "professional vendor dashboard.",
                    "description": "The world's broadest stock catalog with purpose-built AI.",
                    "thought": "The image emphasizes a professional vendor dashboard.",
                    "image": "https://assets.market-storefront.envato-static.com/storefront/assets/elements-banner-panels/codecanyon-3c11510187786083491c71c8ab4015645d52ef55079c53583d3003f6343f85b7.png"
                },
                {
                    "title": "modern checkout experience.",
                    "description": "The world's broadest stock catalog with purpose-built AI.",
                    "thought": "The image demonstrates a modern checkout experience.",
                    "image": "https://assets.market-storefront.envato-static.com/storefront/assets/elements-banner-panels/codecanyon-3c11510187786083491c71c8ab4015645d52ef55079c53583d3003f6343f85b7.png"
                }
            ]


        });
    } catch (error) {
        res.send({
            success: false,
            message: "Something wents wrong",
            error: error
        });

    }
}

// create categary 

const storecategory = async (req, res) => {
    try {

        const { name, slug, description, icon, status, parentId } = req.body;
        if (!name || !slug || !description || !icon || !status) {

            res.send({
                success: false,
                message: "Incorrect Parameters",
                error: error
            });
        }
        // Storing in DB
        const [result] = await connection.execute(
            `INSERT INTO category( name, slug, description, icon, status, parent_id ) 
         VALUES (?, ?, ?, ?, ?, ?)`,
            [name, slug, description, icon, status, parentId]
        );


        res.send({
            success: true,
            message: "Uploaded Sucessgully",
        });
    } catch (error) {
        res.send({
            success: false,
            message: "Something wents wrong",
            error: error
        });

    }
}

const category = async (req, res) => {
    try {

        console.log("Category function called");

        const connection = await Connection;

        console.log("Connection established");

        const [result] = await connection.execute(
            "SELECT * FROM categories"
        );

        console.log(result);

        res.json({
            success: true,
            message: "Categories fetched successfully",
            reply: result
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get the  element by Parent ID  
const categoryByParentId = async (req, res) => {
    try {


        const { _id } = req.params;
        const connection = await Connection;

        console.log("Connection established");

        const [result] = await connection.execute(
            "SELECT * FROM categories WHERE parent_id = ?",
            [_id]
        );

           if (result.length <= 0) {
            res.status(500).json({
                success: false,
                message: "Wrong ParentId found"
            });
        }

        console.log(result);
        console.log("CategoryByParentId function called", _id);

        res.json({
            success: true,
            message: "Categories By Parent ID fetched successfully",
            reply: result
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get the  element by catagory ID  
const Category_id = async (req, res) => {
    try {


        const { _id } = req.params;
        const connection = await Connection;

        console.log("Connection established");

        const [result] = await connection.execute(
            "SELECT * FROM items WHERE category_id = ?",
            [_id]
        );

        if (result.length <= 0) {
            res.status(500).json({
                success: false,
                message: "Wrong category_id found"
            });
        }

        console.log(result);
        console.log("Category category_id function called", _id);

        res.json({
            success: true,
            message: "Categories By category_id fetched successfully",
            reply: result
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};




module.exports = { PosterHome, storecategory, category, categoryByParentId, Category_id };