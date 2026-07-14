export interface NoteResponse {

    id: number;

    title: string;

    description: string;

    reminder: Date;

    backgroundColor: string;

    image: string;

    pin: boolean;

    archive: boolean;

    trash: boolean;

    created: Date;

    edited: Date;

    creatorId: number;

    creatorFirstName: string;

    creatorLastName: string;

    creatorEmail: string;

    noteLabels?: any[];

}