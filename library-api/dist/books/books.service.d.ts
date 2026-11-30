import { PrismaService } from '../prisma/prisma.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
export declare class BooksService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(genreId?: string, search?: string, page?: number, limit?: number): Promise<{
        data: ({
            genre: {
                name: string;
                id: number;
            };
            reviews: {
                id: number;
                rating: number;
                comment: string;
                bookId: number;
                userId: number;
                createdAt: Date;
            }[];
        } & {
            id: number;
            title: string;
            author: string;
            isbn: string;
            description: string | null;
            coverImage: string | null;
            totalCopies: number;
            availableCopies: number;
            genreId: number;
        })[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    findOne(id: number): Promise<{
        genre: {
            name: string;
            id: number;
        };
        reviews: ({
            user: {
                email: string;
                password: string;
                name: string | null;
                role: string;
                id: number;
            };
        } & {
            id: number;
            rating: number;
            comment: string;
            bookId: number;
            userId: number;
            createdAt: Date;
        })[];
    } & {
        id: number;
        title: string;
        author: string;
        isbn: string;
        description: string | null;
        coverImage: string | null;
        totalCopies: number;
        availableCopies: number;
        genreId: number;
    }>;
    create(createBookDto: CreateBookDto): import(".prisma/client").Prisma.Prisma__BookClient<{
        id: number;
        title: string;
        author: string;
        isbn: string;
        description: string | null;
        coverImage: string | null;
        totalCopies: number;
        availableCopies: number;
        genreId: number;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    update(id: number, updateBookDto: UpdateBookDto): import(".prisma/client").Prisma.Prisma__BookClient<{
        id: number;
        title: string;
        author: string;
        isbn: string;
        description: string | null;
        coverImage: string | null;
        totalCopies: number;
        availableCopies: number;
        genreId: number;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
    remove(id: number): import(".prisma/client").Prisma.Prisma__BookClient<{
        id: number;
        title: string;
        author: string;
        isbn: string;
        description: string | null;
        coverImage: string | null;
        totalCopies: number;
        availableCopies: number;
        genreId: number;
    }, never, import("@prisma/client/runtime/library").DefaultArgs>;
}
