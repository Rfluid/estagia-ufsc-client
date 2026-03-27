export interface FavoriteLabFields {
    id: string;
    student_id: string;
    lab_id: string;
    lab_name: string;
    lab_description?: string;
    lab_website?: string;
    created_at: Date;
}

export interface FavoriteOpportunityFields {
    id: string;
    student_id: string;
    opportunity_id: string;
    title: string;
    description: string;
    is_open: boolean;
    created_at: Date;
}

export interface FavoriteIdsResponse {
    lab_ids: string[];
    opportunity_ids: string[];
}
