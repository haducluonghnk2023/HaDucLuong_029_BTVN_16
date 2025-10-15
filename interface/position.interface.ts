import { PositionStatus } from "@/enums/position.enum";

export interface Position{
    id:string,
    positionName:string,
    description:string,
    positionStatus:PositionStatus,
    createdAt:string
}