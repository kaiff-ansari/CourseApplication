import { z } from "zod";


export const courseSchema = z.object({

    courseName: z.string().min(3, "course name  must be atleast 3 characters"),
    descrtion: z.string().min(3,"description must be atleast 3 characters" ),
    price: z.string().min(0, "price can not be negative ")

});