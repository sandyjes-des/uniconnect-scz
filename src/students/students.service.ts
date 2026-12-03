import { 
    Injectable,
    NotFoundException,
} from '@nestjs/common';

import { Student } from './interfaces/student.interface';
import { STUDENTS } from './data/students.data';

@Injectable()
export class StudentsService {
    private readonly students:Student[]= STUDENTS;

    findAll(): Student[]{ // Retorna todos los estudiantes
        return this.students;
    }
    FindById(Id: number): Student { //Restorna un estudiante por ID
        const student = this.students.find(
            (item) => item.id === Id,
        );
        if (!student){
            throw new NotFoundException (
                'Estudiante no encontrado',
            );
        }
        return student;
    }
    FindByDocument(documento: string): Student[]{ //Busca registros de un estudiante mediante un documento
        return this.students.filter(
            (item) => item.documento === documento,
        );
    }
    FindActive(): Student[]{ //Filtra estudiantes activos 
        return this.students.filter(
            (item) => item.estado === 'ACTIVO',
        );
    }
    validateEnrollment(matricula: string){//Valida el estado de una matricula
        const student =  this.students.find(
            (item) => item.matricula === matricula,
        );
        if (!student){
            throw new NotFoundException (
                'Matricula no encontrada'
            );
        }
        return {
            matricula: student.matricula,
            estado: student.estado,
            valido: student.estado==='ACTIVO',
        };
    }
    // Buscar estudiantes por semestre
    FindBySemester(semestre: number): Student[]{
        return this.students.filter(
            (item) => item.semestre === semestre,
        );
    }

// Buscar estudiantes por carrera
    FindByCareer(carrera: string): Student[]{
        return this.students.filter(
            (item) => item.carrera === carrera,
        );
    }
    
// Listar estudiantes Graduados
    FindGraduated(): Student[]{
        return this.students.filter(
            (item) => item.estado === 'GRADUADO',
        );
    }

// Consultar estudiantes con promedio igual o superior al solicitado
    FindByAverage(promedio: number): Student[]{
        return this.students.filter(
            (item) => item.promedio >= promedio,
        );
    }

// Generar estadistica academica
    GetAcademicStatistics(){
        const total = this.students.length;

        const activos = this.students.filter(
            (item) => item.estado === 'ACTIVO',
        ).length;

        const inactivos = this.students.filter(
            (item) => item.estado === 'INACTIVO',
        ).length;

        const graduados = this.students.filter(
            (item) => item.estado === 'GRADUADO',
        ).length;

        const promedioGeneral = this.students.reduce(
            (suma, item) => suma + item.promedio,
            0,
        ) / total;

        return {
            total,
            activos,
            inactivos,
            graduados,
            promedioGeneral,
        };
    }
}

