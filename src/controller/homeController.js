import db from '../models/index'; // import database
import CRUDService from '../services/CRUDService'; // import service

// Hàm getHomePage
let getHomePage = async (req, res) => {
    try {
        let data = await db.User.findAll(); // lấy dữ liệu từ models/index
        console.log('...................');
        console.log(data);
        console.log('...................');
        return res.render('homepage.ejs', {
            data: JSON.stringify(data) // trả dữ liệu về view
        });
    } catch (e) {
        console.log(e);
    }
}

// Hàm getAbout
let getAboutPage = (req, res) => {
    return res.render('test/about.ejs');
}

// Hàm CRUD
let getCRUD = (req, res) => {
    return res.render('crud.ejs');
}

// Hàm findAll CRUD
let getFindAllCrud = async (req, res) => {
    let data = await CRUDService.getAllUser();
    return res.render('users/findAllUser.ejs', {
        datalist: data // gọi view và truyền dữ liệu ra view
    });
}

// Hàm post CRUD
let postCRUD = async (req, res) => {
    let message = await CRUDService.createNewUser(req.body); // gọi service
    console.log(message);
    return res.send('Post crud to server');
}

// Hàm lấy dữ liệu để edit
let getEditCRUD = async (req, res) => {
    let userId = req.query.id;
    if (userId) { // check Id
        let userData = await CRUDService.getUserInfoById(userId);
        return res.render('users/editUser.ejs', {
            data: userData
        });
    } else {
        return res.send('Không lấy được id');
    }
}

// Hàm update CRUD
let putCRUD = async (req, res) => {
    let data = req.body;
    let allUsers = await CRUDService.updateUser(data); // update rồi hiển thị lại danh sách user
    return res.render('users/findAllUser.ejs', {
        datalist: allUsers
    });
}

// Hàm delete CRUD
let deleteCRUD = async (req, res) => {
    let id = req.query.id;
    if (id) {
        await CRUDService.deleteUserById(id);
        return res.send('Deleted!!!!!!!!!!');
    } else {
        return res.send('Not find user');
    }
}

// Export ra object
module.exports = {
    getHomePage: getHomePage,
    getAboutPage: getAboutPage,
    getCRUD: getCRUD,
    postCRUD: postCRUD,
    getFindAllCrud: getFindAllCrud,
    getEditCRUD: getEditCRUD,
    putCRUD: putCRUD,
    deleteCRUD: deleteCRUD
}
