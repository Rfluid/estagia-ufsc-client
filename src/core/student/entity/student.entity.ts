import { Audit } from "../../common/model/audit.model";

export interface StudentFields extends Audit {
    name: string;
    course?: string;
    bio?: string;
}
