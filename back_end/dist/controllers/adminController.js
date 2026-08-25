"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.createCourse = createCourse;
exports.createModule = createModule;
exports.createLesson = createLesson;
exports.grantCourtesy = grantCourtesy;
exports.getSalesReport = getSalesReport;
const adminService = __importStar(require("../services/adminService"));
async function createCourse(req, res) {
    try {
        const course = await adminService.createNewCourse(req.body);
        return res.status(201).json(course);
    }
    catch (error) {
        return res.status(400).json({ error: error.message || 'Erro ao criar curso' });
    }
}
async function createModule(req, res) {
    try {
        const { courseId, title } = req.body;
        const module = await adminService.createNewModule(courseId, title);
        return res.status(201).json(module);
    }
    catch (error) {
        return res.status(400).json({ error: error.message || 'Erro ao criar módulo' });
    }
}
async function createLesson(req, res) {
    try {
        const { moduleId, title, youtubeUrl, duration } = req.body;
        const lesson = await adminService.createNewLesson(moduleId, title, youtubeUrl, duration);
        return res.status(201).json(lesson);
    }
    catch (error) {
        return res.status(400).json({ error: error.message || 'Erro ao cadastrar aula' });
    }
}
async function grantCourtesy(req, res) {
    try {
        const { userEmail, courseId } = req.body;
        const result = await adminService.grantCourtesyAccess(userEmail, courseId);
        return res.status(201).json(result);
    }
    catch (error) {
        return res.status(400).json({ error: error.message || 'Erro ao conceder cortesia' });
    }
}
async function getSalesReport(_req, res) {
    try {
        const report = await adminService.generateSalesReport();
        return res.json(report);
    }
    catch (error) {
        return res.status(500).json({ error: error.message || 'Erro ao gerar relatório de vendas' });
    }
}
