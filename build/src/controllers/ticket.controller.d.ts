import type { Response } from "express";
import type { AuthRequest } from "../middleware/auth.middleware.js";
export declare class TicketController {
    getAllTickets(_req: AuthRequest, res: Response): Promise<Response<any, Record<string, any>>>;
    getTicketById(req: AuthRequest, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    getTicketsByAreaId(req: AuthRequest, res: Response): Promise<Response<any, Record<string, any>>>;
    getTicketsByResponsibleId(req: AuthRequest, res: Response): Promise<Response<any, Record<string, any>>>;
    assignTicket(req: AuthRequest, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    claimTicket(req: AuthRequest, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    createTicket(req: AuthRequest, res: Response): Promise<Response<any, Record<string, any>>>;
    updateTicketDetails(req: AuthRequest, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
    deleteTicket(req: AuthRequest, res: Response): Promise<Response<any, Record<string, any>> | undefined>;
}
//# sourceMappingURL=ticket.controller.d.ts.map