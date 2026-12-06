import { z } from "zod";
type Evento = {
    title: string;
    time: string;
    attendees: string[];
};
declare const allDefinitions: ({
    function: () => Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    declaration: {
        name: string;
        description: string;
        parameters: {};
    };
} | {
    function: ({ date }: {
        date: string;
    }) => Promise<{
        content: {
            type: "text";
            text: string;
        }[];
        structuredContent: {
            events: Evento[];
        };
    }>;
    declaration: {
        name: string;
        description: string;
        parameters: {
            date: z.ZodString;
        };
    };
} | {
    function: ({ title, date, time, attendees }: {
        title: string;
        date: string;
        time: string;
        attendees?: string[];
    }) => Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    declaration: {
        name: string;
        description: string;
        parameters: {
            title: z.ZodString;
            date: z.ZodString;
            time: z.ZodString;
            attendees: z.ZodOptional<z.ZodArray<z.ZodString, "many">>;
        };
    };
} | {
    function: ({ title, date, newTime }: {
        title: string;
        date: string;
        newTime: string;
    }) => Promise<{
        content: {
            type: "text";
            text: string;
        }[];
    }>;
    declaration: {
        name: string;
        description: string;
        parameters: {
            title: z.ZodString;
            date: z.ZodString;
            newTime: z.ZodString;
        };
    };
})[];
export { allDefinitions };
//# sourceMappingURL=calendar.d.ts.map