import { PasajeroService } from '../services/pasajero.service.js';
import { PasajeroRepository } from '../repositories/pasajero.repository.js';
import { handleControllerError, validateAndGetId } from '../utils/controller.utils.js';
const pasajeroRepository = new PasajeroRepository();
const pasajeroService = new PasajeroService(pasajeroRepository);
export class PasajeroController {
    // GET api/pasajeros
    async getAll(_req, res) {
        try {
            const pasajeros = await pasajeroService.getAllPasajeros();
            res.status(200).json(pasajeros);
        }
        catch (error) {
            handleControllerError(error, res, 'Error al obtener pasajeros');
        }
    }
    // GET api/pasajeros/:id
    async getById(req, res) {
        const id_pasajero = validateAndGetId(req, res, 'id');
        if (id_pasajero === null)
            return;
        try {
            const pasajero = await pasajeroService.getPasajeroById(id_pasajero);
            res.status(200).json(pasajero);
        }
        catch (error) {
            handleControllerError(error, res, 'Error al obtener el pasajero');
        }
    }
    // POST api/pasajeros
    async create(req, res) {
        const { nombre, documento_id, info_contacto } = req.body;
        try {
            const data = { nombre, documento_id, info_contacto };
            const newPasajero = await pasajeroService.createPasajero(data);
            res.status(201).json(newPasajero);
        }
        catch (error) {
            handleControllerError(error, res, 'Error interno del servidor al crear pasajero.');
        }
    }
    // PUT api/pasajeros/:id
    async update(req, res) {
        const id_pasajero = validateAndGetId(req, res, 'id');
        if (id_pasajero === null)
            return;
        const data = req.body;
        try {
            const updatedPasajero = await pasajeroService.updatePasajero(id_pasajero, data);
            res.status(200).json(updatedPasajero);
        }
        catch (error) {
            handleControllerError(error, res, 'Error al actualizar el pasajero.');
        }
    }
    // DELETE api/pasajeros/:id
    async remove(req, res) {
        const id_pasajero = validateAndGetId(req, res, 'id');
        if (id_pasajero === null)
            return;
        try {
            await pasajeroService.deletePasajero(id_pasajero);
            res.status(204).send();
        }
        catch (error) {
            if (error.code === 'P2003') {
                return res.status(409).json({
                    message: `No se puede eliminar el pasajero con ID ${id_pasajero} porque tiene tickets asociados.`,
                    code: 'P2003'
                });
            }
            handleControllerError(error, res, 'Error al eliminar el pasajero.');
        }
    }
}
//# sourceMappingURL=pasajero.controller.js.map