import { Audit } from "../../common/model/audit.model";

export interface OpportunityFields extends Audit {
    lab_id: string;
    title: string;
    description: string;
    is_open: boolean;
}
