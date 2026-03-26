import { Audit } from "../../common/model/audit.model";
import { MessageFields } from "../../message/entity/message.entity";

export interface SessionFields extends Audit {
    student_id: string;
    messages?: MessageFields[];
}
