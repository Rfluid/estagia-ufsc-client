import { Audit } from "../../common/model/audit.model";

export interface LabFields extends Audit {
    name: string;
    description?: string;
    website?: string;
}
