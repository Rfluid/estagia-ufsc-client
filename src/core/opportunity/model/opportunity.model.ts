export interface CreateOpportunityModel {
    title: string;
    description: string;
    is_open?: boolean;
}

export interface UpdateOpportunityModel {
    title?: string;
    description?: string;
    is_open?: boolean;
}
