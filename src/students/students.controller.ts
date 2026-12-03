import { 
    Controller, //Define un controlador HTTP
    Get, //Define una ruta para solicitudes GET
    Param, // Obtiene los parametros de la URL
    ParseIntPipe, // Valida y convierte parametros a numeros enteros
    ParseFloatPipe,
} from '@nestjs/common';
import { StudentsService } from './students.service';
//import { get } from 'http';

@Controller('students')
export class StudentsController {
    constructor(  // Permite recibir las dependencias del controlador
        private readonly studentsService:StudentsService,
    ){}
    @Get()
    findAll(){
        return this.studentsService.findAll();
    }
    @Get('active')
    findActive(){
        return this.studentsService.FindActive();
    }
    @Get('document/:documento')
    findByDocument(
        @Param('documento') documento:string,
    ){
        return this.studentsService.FindByDocument(documento,);
    }
    @Get('validate/:matricula')
    ValidateEnrollment(
        @Param('matricula') matricula:string
    ){
        return this.studentsService.validateEnrollment(matricula);
    }
        @Get('semester/:semestre')
    FindBySemester(
        @Param('semestre', ParseIntPipe) semestre: number,
    ){
        return this.studentsService.FindBySemester(semestre);
    }

    @Get('career/:carrera')
    FindByCareer(
        @Param('carrera') carrera: string,
    ){
        return this.studentsService.FindByCareer(carrera);
    }

    @Get('graduated')
    FindGraduated(){
        return this.studentsService.FindGraduated();
    }

    @Get('average/:promedio')
    FindByAverage(
        @Param('promedio', ParseFloatPipe) promedio: number,
    ){
        return this.studentsService.FindByAverage(promedio);
    }

    @Get('statistics')
    GetAcademicStatistics(){
        return this.studentsService.GetAcademicStatistics();
    }
    @Get(':id')
    findById(
        @Param('id',ParseIntPipe) id: number,
    ){
        return this.studentsService.FindById(id);
    }
}
