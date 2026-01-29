var connect = require('./connect');


class Period {

    async create(periodParm) {
        try {
            var sql = " INSERT INTO academic_period SET  name = ? , created_at = ? ";
            var param = [periodParm.name, new Date()];

            var con = await connect.createConnection();

            await new Promise((resolve, reject) => {
                con.query(sql, param, function (err, result) {
                    con.release(); // Importante siempre liberar la conexión despues de utilizarla.  
                    if (err) {
                        console.log(err);
                        reject(err)
                        return;
                    }
                    resolve(result);
                })
            })

        }
        catch (ex) {
            console.log(ex);
        }
    }

    async single(criteria) {
        try {

            criteria.limit = 1;
            let list = await this.filter(criteria)

            return list.length > 0 ? list[0] : null;
        }
        catch (ex) {
            console.log(ex);
        }
    }

    async filter(criteria) {
        try {

            var sql = `SELECT 
                            s.id, 
                            s.name,                           
                            s.created_at                            
                        FROM 
                            academic_period s
                       `;
            var param = [];
            let condition = "";

            if (criteria.id) {
                condition += (condition ? " AND " : " WHERE ") + (" s.id = ? ")
                param.push(criteria.id)
            }

            sql += condition;

            if (criteria.limit)
                sql += " limit " + criteria.limit

            var con = await connect.createConnection();

            var periods = await new Promise((resolve, reject) => {
                con.query(sql, param, function (err, result) {

                    con.release(); // Importante siempre liberar la conexión despues de utilizarla.  
                    if (err) {
                        reject(err)
                        return;
                    }

                    var list = [];

                    for (let i = 0; i < result.length; i++) {
                        list.push({
                            id: result[i].id,
                            name: result[i].name,
                            created_at: result[i].created_at
                        })
                    }

                    resolve(list);
                })

            })

            return periods;



        }
        catch (ex) {
            console.log(ex);
        }
    }

    async create_subject(periodParm) {
        try {
            var sql = " INSERT INTO academic_period_subject SET  period_id = ? , teacher_id = ?, subject_id = ?, section = ?, classroom = ?, created_at = ? ";
            var param = [periodParm.period_id, periodParm.teacher_id, periodParm.subject_id, periodParm.section, periodParm.classroom, new Date()];

            var con = await connect.createConnection();

            await new Promise((resolve, reject) => {
                con.query(sql, param, function (err, result) {
                    con.release(); // Importante siempre liberar la conexión despues de utilizarla.  
                    if (err) {
                        console.log(err);
                        reject(err)
                        return;
                    }
                    resolve(result);
                })
            })

        }
        catch (ex) {
            console.log(ex);
        }
    }

    async single_subject(criteria) {
        try {

            criteria.limit = 1;
            let list = await this.filter_subject(criteria)

            return list.length > 0 ? list[0] : null;
        }
        catch (ex) {
            console.log(ex);
        }
    }

    async filter_subject(criteria) {
        try {

            var sql = `SELECT 
                            ps.id, 
                            ps.period_id,
                            a.name period,
                            ps.subject_id,
                            s.name subject,
                            ps.teacher_id,                            
                            t.name teacher,                            
                            ps.created_at,
                            ps.section                           
                        FROM 
                            academic_period_subject ps
                        INNER JOIN 
                            academic_period a ON ps.period_id = a.id
                        INNER JOIN                             
                            subject s  ON ps.subject_id = s.id
                        INNER JOIN                             
                            teacher t ON ps.teacher_id = t.id
                       `;
            var param = [];
            let condition = "";

            if (criteria.id) {
                condition += (condition ? " AND " : " WHERE ") + (" ps.id = ? ")
                param.push(criteria.id)
            }

            if (criteria.period_id) {
                condition += (condition ? " AND " : " WHERE ") + (" ps.period_id = ? ")
                param.push(criteria.period_id)
            }

            if (criteria.teacher_id) {
                condition += (condition ? " AND " : " WHERE ") + (" ps.teacher_id = ? ")
                param.push(criteria.teacher_id)
            }

            if (criteria.subject_id) {
                condition += (condition ? " AND " : " WHERE ") + (" ps.subject_id = ? ")
                param.push(criteria.subject_id)
            }


            sql += condition;

            if (criteria.limit)
                sql += " limit " + criteria.limit

            var con = await connect.createConnection();

            var periodSubjects = await new Promise((resolve, reject) => {
                con.query(sql, param, function (err, result) {

                    con.release(); // Importante siempre liberar la conexión despues de utilizarla.  
                    if (err) {
                        reject(err)
                        return;
                    }

                    var list = [];

                    for (let i = 0; i < result.length; i++) {
                        list.push({
                            id: result[i].id,                           
                            period: result[i].period,
                            period_id: result[i].period_id,
                            subject: result[i].subject,
                            subject_id: result[i].subject_id,
                            teacher_id: result[i].teacher_id,
                            teacher: result[i].teacher,
                            created_at: result[i].created_at,
                            section: result[i].section
                        })
                    }

                    resolve(list);
                })

            })
            
            
            return periodSubjects;
            


        }
        
        catch (ex) {
            console.log(ex);
        }
    }
    async filter_subject_with_sections(criteria) {
        try {
            var sql = `SELECT 
                            aps.id,
                            aps.period_id,
                            aps.teacher_id,
                            aps.subject_id,
                            aps.classroom,
                            aps.section,
                            a.name period,
                            t.name teacher,
                            s.name subject
                        FROM 
                            academic_period_subject aps
                        INNER JOIN 
                            academic_period a ON aps.period_id = a.id
                        INNER JOIN                             
                            teacher t  ON aps.teacher_id = t.id
                        INNER JOIN                             
                            subject s  ON aps.subject_id = s.id`;
            var param = [];
            let condition = "";
    
            if (criteria.period_id) {
                condition += (condition ? " AND " : " WHERE ") + (" aps.period_id = ? ")
                param.push(criteria.period_id)
            }
    
            if (criteria.teacher_id) {
                condition += (condition ? " AND " : " WHERE ") + (" aps.teacher_id = ? ")
                param.push(criteria.teacher_id)
            }
    
            if (criteria.subject_id) {
                condition += (condition ? " AND " : " WHERE ") + (" aps.subject_id = ? ")
                param.push(criteria.subject_id)
            }
    
            sql += condition;
    
            if (criteria.limit)
                sql += " limit " + criteria.limit
    
            var con = await connect.createConnection();
    
            var subjects = await new Promise((resolve, reject) => {
                con.query(sql, param, function (err, result) {
    
                    con.release(); // Importante siempre liberar la conexión despues de utilizarla.  
                    if (err) {
                        reject(err)
                        return;
                    }
    
                    var list = [];
    
                    for (let i = 0; i < result.length; i++) {
                        list.push({
                            id: result[i].id,
                            period: result[i].period,
                            period_id: result[i].period_id,
                            teacher: result[i].teacher,
                            teacher_id: result[i].teacher_id,
                            subject: result[i].subject,
                            subject_id: result[i].subject_id,
                            classroom: result[i].classroom,
                            section: result[i].section
                        })
                    }
    
                    resolve(list);
                })
    
            })
    
            // Group subjects by subject ID and add sections property
            var groupedSubjects = subjects.reduce((acc, subject) => {
                if (!acc[subject.id_subject]) {
                    acc[subject.id_subject] = {
                        id: subject.id_subject,
                        period: subject.period,
                        teacher: subject.teacher,
                        subject: subject.subject,
                        sections: []
                    };
                }
                acc[subject.id_subject].sections.push({
                    id: subject.id,
                    section: subject.section
                });
                return acc;
            }, {});
    
            return Object.values(groupedSubjects);
    
        }
        catch (ex) {
            console.log(ex);
        }
    }

    async delete_subject(periodParm) {
        try {
            var sql = " DELETE FROM academic_period_subject WHERE id = ? ";
            var param = [periodParm.id];

            var con = await connect.createConnection();

            await new Promise((resolve, reject) => {
                con.query(sql, param, function (err, result) {
                    con.release(); // Importante siempre liberar la conexión despues de utilizarla.  
                    if (err) {
                        console.log(err);
                        reject(err)
                        return;
                    }
                    resolve(result);
                })
            })

        }
        catch (ex) {
            console.log(ex);
        }
    }
    async filter_inscriptions(criteria) {
        try {
            var sql = `SELECT 
                            m.id, 
                            m.id_period,
                            a.name period,
                            m.id_student,
                            s.name student,
                            m.estatus,
                            m.fecha                            
                        FROM 
                            matricula m
                        INNER JOIN 
                            academic_period a ON m.id_period = a.id
                        INNER JOIN                             
                            student s  ON m.id_student = s.id
                        WHERE m.id_period = ?`;
            var param = [criteria.period_id];
            let condition = "";
    
            if (criteria.id_period) {
                condition += (condition ? " AND " : " WHERE ") + (" m.id_period = ? ")
                param.push(criteria.id_period)
            }
    
            if (criteria.id_student) {
                condition += (condition ? " AND " : " WHERE ") + (" m.id_student = ? ")
                param.push(criteria.id_student)
            }
    
            sql += condition;
    
            if (criteria.limit)
                sql += " limit " + criteria.limit
    
            var con = await connect.createConnection();
    
            var inscriptions = await new Promise((resolve, reject) => {
                con.query(sql, param, function (err, result) {
    
                    con.release(); // Importante siempre liberar la conexión despues de utilizarla.  
                    if (err) {
                        reject(err)
                        return;
                    }
    
                    var list = [];
    
                    for (let i = 0; i < result.length; i++) {
                        list.push({
                            id: result[i].id,
                            period: result[i].period,
                            id_period: result[i].id_period,
                            student: result[i].student,
                            id_student: result[i].id_student,
                            estatus: result[i].estatus,
                            fecha: result[i].fecha
                        })
                    }
    
                    resolve(list);
                })
    
            })
    
            return inscriptions;
    
        }
        catch (ex) {
            console.log(ex);
        }
    }
    async single_inscription(criteria) {
        try {
            criteria.limit = 1;
            let list = await this.filter_inscriptions(criteria);
            return list.length > 0 ? list[0] : null;
        } catch (ex) {
            console.log(ex);
        }
    }

    async create_inscription(inscriptionParm) {
        try {
            var sql = " INSERT INTO matricula SET id_period = ?, id_student = ?, detail = ?, estatus = ?, fecha = ? ";
            var param = [inscriptionParm.period_id, inscriptionParm.student_id, inscriptionParm.detail, inscriptionParm.estatus, new Date()];
    
            var con = await connect.createConnection();
    
            await new Promise((resolve, reject) => {
                con.query(sql, param, function (err, result) {
                    con.release(); // Importante siempre liberar la conexión despues de utilizarla.  
                    if (err) {
                        console.log(err);
                        reject(err)
                        return;
                    }
                    resolve(result);
                })
            })
    
        }
        catch (ex) {
            console.log(ex);
        }
    }

    async create_inscription_detail(inscriptionDetailParm) {
        try {
            var sql = " INSERT INTO detalle_insc SET id_incripcion = ?, id_aps = ? ";
            var param = [inscriptionDetailParm.inscription_id, inscriptionDetailParm.section_id];
    
            var con = await connect.createConnection();
    
            await new Promise((resolve, reject) => {
                con.query(sql, param, function (err, result) {
                    con.release(); // Importante siempre liberar la conexión despues de utilizarla.  
                    if (err) {
                        console.log(err);
                        reject(err)
                        return;
                    }
                    resolve(result);
                })
            })
    
        }
        catch (ex) {
            console.log(ex);
        }
    }
    async update_inscription(setParm, whereParm) {
    try {
        var sql = " UPDATE matricula SET ";
        var param = [];

        if (setParm.status) {
            sql += " estatus = ? ";
            param.push(setParm.status);
        }

        if (whereParm.id) {
            sql += " WHERE id = ? ";
            param.push(whereParm.id);
        }

        var con = await connect.createConnection();

        await new Promise((resolve, reject) => {
            con.query(sql, param, function (err, result) {
                con.release(); // Importante siempre liberar la conexión despues de utilizarla.  
                if (err) {
                    console.log(err);
                    reject(err)
                    return;
                }
                resolve(result);
            })
        })

    }
    catch (ex) {
        console.log(ex);
    }
}

}

module.exports.Period = Period;