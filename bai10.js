const { MongoClient } = require("mongodb");

const url = "mongodb://127.0.0.1:27017";
const client = new MongoClient(url);

async function main() {
    try {
        await client.connect();
        console.log("Ket noi MongoDB thanh cong!");

        const db = client.db("qlsinhvien");

        const department = db.collection("department");
        const students = db.collection("students_join");

        await department.deleteMany({});
        await department.insertMany([
            { makhoa: "CNTT", tenkhoa: "Cong nghe thong tin" },
            { makhoa: "QTKD", tenkhoa: "Quan tri kinh doanh" }
        ]);

        await students.deleteMany({});
        await students.insertMany([
            { masv: "SV01", hoten: "Huynh Thanh Tung", makhoa: "CNTT" },
            { masv: "SV02", hoten: "Pham Hoang Hai", makhoa: "CNTT" },
            { masv: "SV03", hoten: "Nguyen Thanh Danh", makhoa: "QTKD" },
            { masv: "SV04", hoten: "Nguyen Anh Quan", makhoa: "QTKD" }
        ]);

        const result = await students.aggregate([
            {
                $lookup: {
                    from: "department",
                    localField: "makhoa",
                    foreignField: "makhoa",
                    as: "khoa"
                }
            },
            {
                $unwind: {
                    path: "$khoa",
                    preserveNullAndEmptyArrays: true
                }
            },
            {
                $project: {
                    _id: 0,
                    masv: 1,
                    hoten: 1,
                    makhoa: 1,
                    tenkhoa: {
                        $ifNull: [
                            "$khoa.tenkhoa",
                            "Khong tim thay khoa"
                        ]
                    }
                }
            }
        ]).toArray();

        console.log("\nDANH SACH SINH VIEN VA KHOA:");

        result.forEach((sv) => {
            console.log("-------------------------");
            console.log("Ma sinh vien:", sv.masv);
            console.log("Ho ten:", sv.hoten);
            console.log("Ma khoa:", sv.makhoa);
            console.log("Ten khoa:", sv.tenkhoa);
        });

    } catch (error) {
        console.log("Loi:", error);
    } finally {
        await client.close();
        console.log("\nDa dong ket noi MongoDB!");
    }
}

main();