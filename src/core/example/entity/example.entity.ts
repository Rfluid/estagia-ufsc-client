import { Audit } from "../../common/model/audit.model";

export interface ExampleFields extends Audit {
    title: string;
    description: string;
    status: "active" | "inactive";
}

export type Example = ExampleFields;
