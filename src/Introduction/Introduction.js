import CodeList from "./CodeList/CodeList";
import ModelList from "./Models/ModelList";
import {Card} from "antd";
import {Link} from "react-router-dom";


const Introduction = () => {
    // const a = [[[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 124, 253, 255, 63, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 96, 244, 251, 253, 62, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 127, 251, 251, 253, 62, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 68, 236, 251, 211, 31, 8, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 60, 228, 251, 251, 94, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 155, 253, 253, 189, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 20, 253, 251, 235, 66, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 32, 205, 253, 251, 126, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 104, 251, 253, 184, 15, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 80, 240, 251, 193, 23, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 32, 253, 253, 253, 159, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 151, 251, 251, 251, 39, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 48, 221, 251, 251, 172, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 234, 251, 251, 196, 12, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 253, 251, 251, 89, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 159, 255, 253, 253, 31, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 48, 228, 253, 247, 140, 8, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 64, 251, 253, 220, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 64, 251, 253, 220, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 24, 193, 253, 220, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], [[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 55, 148, 210, 253, 253, 113, 87, 148, 55, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 87, 232, 252, 253, 189, 210, 252, 252, 253, 168, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 57, 242, 252, 190, 65, 5, 12, 182, 252, 253, 116, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 96, 252, 252, 183, 14, 0, 0, 92, 252, 252, 225, 21, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 132, 253, 252, 146, 14, 0, 0, 0, 215, 252, 252, 79, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 126, 253, 247, 176, 9, 0, 0, 8, 78, 245, 253, 129, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 16, 232, 252, 176, 0, 0, 0, 36, 201, 252, 252, 169, 11, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 22, 252, 252, 30, 22, 119, 197, 241, 253, 252, 251, 77, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 16, 231, 252, 253, 252, 252, 252, 226, 227, 252, 231, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 55, 235, 253, 217, 138, 42, 24, 192, 252, 143, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 62, 255, 253, 109, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 71, 253, 252, 21, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 253, 252, 21, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 71, 253, 252, 21, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 106, 253, 252, 21, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 45, 255, 253, 21, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 218, 252, 56, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 96, 252, 189, 42, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 14, 184, 252, 170, 11, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 14, 147, 252, 42, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]], [[0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 13, 25, 100, 122, 7, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 33, 151, 208, 252, 252, 252, 146, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 40, 152, 244, 252, 253, 224, 211, 252, 232, 40, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 15, 152, 239, 252, 252, 252, 216, 31, 37, 252, 252, 60, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 96, 252, 252, 252, 252, 217, 29, 0, 37, 252, 252, 60, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 181, 252, 252, 220, 167, 30, 0, 0, 77, 252, 252, 60, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 26, 128, 58, 22, 0, 0, 0, 0, 100, 252, 252, 60, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 157, 252, 252, 60, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 110, 121, 122, 121, 202, 252, 194, 3, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 10, 53, 179, 253, 253, 255, 253, 253, 228, 35, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 5, 54, 227, 252, 243, 228, 170, 242, 252, 252, 231, 117, 6, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 6, 78, 252, 252, 125, 59, 0, 18, 208, 252, 252, 252, 252, 87, 7, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 5, 135, 252, 252, 180, 16, 0, 21, 203, 253, 247, 129, 173, 252, 252, 184, 66, 49, 49, 0, 0, 0], [0, 0, 0, 0, 0, 3, 136, 252, 241, 106, 17, 0, 53, 200, 252, 216, 65, 0, 14, 72, 163, 241, 252, 252, 223, 0, 0, 0], [0, 0, 0, 0, 0, 105, 252, 242, 88, 18, 73, 170, 244, 252, 126, 29, 0, 0, 0, 0, 0, 89, 180, 180, 37, 0, 0, 0], [0, 0, 0, 0, 0, 231, 252, 245, 205, 216, 252, 252, 252, 124, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 207, 252, 252, 252, 252, 178, 116, 36, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 13, 93, 143, 121, 23, 6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]]]
    // console.log(a.length) // 3
    // console.log(a[0].length) // 28
    // console.log(a[0][0].length) // 28
    return (
        <div
            id="page-container"
            className="mx-auto flex min-h-dvh w-full min-w-[320px] flex-col bg-gray-100"
        >
            <main id="page-content" className="flex max-w-full flex-auto flex-col">
                <div className="bg-gray-900">
                    <header id="page-header" className="flex flex-none items-center py-10">
                        <div
                            className="container mx-auto flex flex-col gap-6 px-4 text-center sm:flex-row sm:items-center sm:justify-between sm:gap-0 lg:px-8 xl:max-w-6xl"
                        >
                            <div>
                                <a
                                    href="javascript:void(0)"
                                    className="inline-flex items-center gap-2 text-lg font-bold tracking-wide text-white hover:opacity-75"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 20 20"
                                        fill="currentColor"
                                        data-slot="icon"
                                        className="hi-mini hi-link inline-block size-5 opacity-50"
                                    >
                                        <path
                                            d="M12.232 4.232a2.5 2.5 0 0 1 3.536 3.536l-1.225 1.224a.75.75 0 0 0 1.061 1.06l1.224-1.224a4 4 0 0 0-5.656-5.656l-3 3a4 4 0 0 0 .225 5.865.75.75 0 0 0 .977-1.138 2.5 2.5 0 0 1-.142-3.667l3-3Z"
                                        />
                                        <path
                                            d="M11.603 7.963a.75.75 0 0 0-.977 1.138 2.5 2.5 0 0 1 .142 3.667l-3 3a2.5 2.5 0 0 1-3.536-3.536l1.225-1.224a.75.75 0 0 0-1.061-1.06l-1.224 1.224a4 4 0 1 0 5.656 5.656l3-3a4 4 0 0 0-.225-5.865Z"
                                        />
                                    </svg>
                                    <span>深度学习云平台</span>
                                </a>
                            </div>
                            <nav
                                className="flex items-center justify-center gap-4 text-sm sm:gap-6"
                            >
                                <a
                                    className="font-semibold text-gray-400 hover:text-white"
                                >
                                    <Link to={'/editor/17/hello3'}>
                                        <span>代码编辑器</span>
                                    </Link>
                                </a>
                                <a
                                    className="font-semibold text-gray-400 hover:text-white"
                                >
                                    <Link to={"/blueprint/cnn/cnn"}>
                                        <span>可视化编辑器</span>
                                    </Link>
                                </a>
                                <a
                                    href="javascript:void(0)"
                                    className="font-semibold text-gray-400 hover:text-white"
                                >
                                    <Link to={'/datacenter'}>
                                        <span>数据处理</span>
                                    </Link>
                                </a>
                                <a
                                    href="javascript:void(0)"
                                    className="font-semibold text-gray-400 hover:text-white"
                                >
                                    <Link to={'/result'}>
                                        <span>运行结果</span>
                                    </Link>
                                </a>
                                {/*<a*/}
                                {/*    href="javascript:void(0)"*/}
                                {/*    className="inline-flex items-center gap-2 font-semibold text-gray-400 hover:text-white"*/}
                                {/*>*/}
                                {/*    <svg*/}
                                {/*        xmlns="http://www.w3.org/2000/svg"*/}
                                {/*        viewBox="0 0 20 20"*/}
                                {/*        fill="currentColor"*/}
                                {/*        data-slot="icon"*/}
                                {/*        className="hi-mini hi-user-circle inline-block size-5 opacity-50"*/}
                                {/*    >*/}
                                {/*        <path*/}
                                {/*            fill-rule="evenodd"*/}
                                {/*            d="M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-5.5-2.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0ZM10 12a5.99 5.99 0 0 0-4.793 2.39A6.483 6.483 0 0 0 10 16.5a6.483 6.483 0 0 0 4.793-2.11A5.99 5.99 0 0 0 10 12Z"*/}
                                {/*            clip-rule="evenodd"*/}
                                {/*        />*/}
                                {/*    </svg>*/}
                                {/*    <span>Sign In</span>*/}
                                {/*</a>*/}
                            </nav>
                        </div>
                    </header>

                    <div
                        className="container mx-auto px-4 pt-16 lg:px-8 lg:pt-32 xl:max-w-6xl"
                    >
                        <div className="text-center">
                            <h2
                                className="mb-4 text-balance text-3xl font-extrabold text-white md:text-5xl"
                            >
                                云平台深度学习
                            </h2>
                            <h3
                                className="mx-auto text-lg font-medium text-gray-400 md:text-xl md:leading-relaxed lg:w-2/3"
                            >
                                提供简单易用的深度学习模型编辑功能
                            </h3>
                        </div>
                        <div className="flex flex-wrap justify-center gap-4 pb-16 pt-10">
                            <button
                                type="button"
                                className="inline-flex items-center justify-center gap-2 rounded-full border border-blue-800 bg-blue-800 px-6 py-4 font-semibold leading-6 text-white hover:border-blue-700/50 hover:bg-blue-700/50 hover:text-white focus:outline-none focus:ring focus:ring-blue-500/50 active:border-blue-700 active:bg-blue-700"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 20 20"
                                    fill="currentColor"
                                    data-slot="icon"
                                    className="hi-mini hi-arrow-right inline-block size-5 opacity-50"
                                >
                                    <path
                                        fill-rule="evenodd"
                                        d="M3 10a.75.75 0 0 1 .75-.75h10.638L10.23 5.29a.75.75 0 1 1 1.04-1.08l5.5 5.25a.75.75 0 0 1 0 1.08l-5.5 5.25a.75.75 0 1 1-1.04-1.08l4.158-3.96H3.75A.75.75 0 0 1 3 10Z"
                                        clip-rule="evenodd"
                                    />
                                </svg>
                                <span>Get Started</span>
                            </button>
                            <button
                                type="button"
                                className="inline-flex items-center justify-center gap-2 rounded-full border border-gray-800 bg-gray-800 px-6 py-4 font-semibold leading-6 text-white hover:border-gray-700/50 hover:bg-gray-700/50 hover:text-white focus:outline-none focus:ring focus:ring-gray-500/25 active:border-gray-700 active:bg-gray-700"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 20 20"
                                    fill="currentColor"
                                    data-slot="icon"
                                    className="hi-mini hi-eye inline-block size-5 opacity-50"
                                >
                                    <path d="M10 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"/>
                                    <path
                                        fill-rule="evenodd"
                                        d="M.664 10.59a1.651 1.651 0 0 1 0-1.186A10.004 10.004 0 0 1 10 3c4.257 0 7.893 2.66 9.336 6.41.147.381.146.804 0 1.186A10.004 10.004 0 0 1 10 17c-4.257 0-7.893-2.66-9.336-6.41ZM14 10a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z"
                                        clip-rule="evenodd"
                                    />
                                </svg>
                                <span>Live Demo</span>
                            </button>
                        </div>
                        <div
                            className="relative mx-5 -mb-20 rounded-xl bg-white p-2 shadow-lg sm:-mb-40 lg:mx-32"
                        >
                            <div className="aspect-h-10 aspect-w-16 w-full bg-gray-200">
                                <img
                                    src="https://images.unsplash.com/photo-1639762681057-408e52192e55?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTR8fG5ldXJhbCUyMG5ldHdvcmt8ZW58MHx8MHx8fDA%3D"
                                    alt="Hero Image"
                                    className="mx-auto rounded-lg"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-white pt-40">
                    <div
                        className="container mx-auto space-y-16 px-4 py-16 lg:px-8 lg:py-32 xl:max-w-6xl"
                    >
                        <div className="text-center">
                            <h2 className="mb-4 text-3xl font-extrabold md:text-4xl">
                                工具
                            </h2>
                            {/*<h3*/}
                            {/*    className="mx-auto text-lg font-medium text-gray-600 md:text-xl md:leading-relaxed lg:w-2/3"*/}
                            {/*>*/}
                            {/*    We built the best tools to elevate your marketing efforts.*/}
                            {/*</h3>*/}
                        </div>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-12">
                            <div className="py-5 text-center">
                                <div
                                    className="relative mb-12 ml-3 inline-flex h-16 w-16 items-center justify-center"
                                >
                                    <div
                                        className="absolute inset-0 -m-3 translate-x-1 translate-y-1 rounded-full bg-blue-300"
                                    ></div>
                                    <div
                                        className="absolute inset-0 -m-3 rounded-full bg-blue-600/75"
                                    ></div>
                                    <svg
                                        stroke="currentColor"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="hi-outline hi-code relative inline-block h-10 w-10 text-white opacity-90 transition duration-150 ease-out group-hover:scale-125 group-hover:opacity-100"
                                    >
                                        <path
                                            stroke-linecap="round"
                                            stroke-linejoin="round"
                                            stroke-width="2"
                                            d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                                        ></path>
                                    </svg>
                                </div>
                                <h4 className="mb-2 text-xl font-bold">代码编辑器</h4>
                                <p className="text-left leading-relaxed text-gray-600">
                                    使用代码对深度学习模型进行编辑与组合
                                </p>
                            </div>
                            <div className="py-5 text-center">
                                <div
                                    className="relative mb-12 ml-3 inline-flex h-16 w-16 items-center justify-center"
                                >
                                    <div
                                        className="absolute inset-0 -m-3 translate-x-1 translate-y-1 rounded-full bg-blue-300"
                                    ></div>
                                    <div
                                        className="absolute inset-0 -m-3 rounded-full bg-blue-600/75"
                                    ></div>
                                    <svg
                                        stroke="currentColor"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="hi-outline hi-device-mobile relative inline-block h-10 w-10 text-white opacity-90 transition duration-150 ease-out group-hover:scale-125 group-hover:opacity-100"
                                    >
                                        <path
                                            stroke-linecap="round"
                                            stroke-linejoin="round"
                                            stroke-width="2"
                                            d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
                                        ></path>
                                    </svg>
                                </div>
                                <h4 className="mb-2 text-xl font-bold">可视化编辑器</h4>
                                <p className="text-left leading-relaxed text-gray-600">
                                    使用拖拽和点击的方式对深度学习模型进行可视化编辑
                                </p>
                            </div>
                            <div className="py-5 text-center">
                                <div
                                    className="relative mb-12 ml-3 inline-flex h-16 w-16 items-center justify-center"
                                >
                                    <div
                                        className="absolute inset-0 -m-3 translate-x-1 translate-y-1 rounded-full bg-blue-300"
                                    ></div>
                                    <div
                                        className="absolute inset-0 -m-3 rounded-full bg-blue-600/75"
                                    ></div>
                                    <span
                                        className="relative text-xl font-semibold text-white opacity-90 transition duration-150 ease-out group-hover:scale-125 group-hover:opacity-100"
                                    >JS</span
                                    >
                                </div>
                                <h4 className="mb-2 text-xl font-bold">运行</h4>
                                <p className="text-left leading-relaxed text-gray-600">
                                    完备的运行结果查看功能
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="relative bg-white">
                    <div className="absolute inset-0 skew-y-1 bg-blue-900"></div>
                    <div
                        className="container relative mx-auto space-y-16 px-4 py-16 lg:px-8 lg:py-32 xl:max-w-7xl"
                    >
                        <div className="text-center">
                            <h2 className="text-3xl font-extrabold text-white md:text-4xl">
                                如何使用？
                            </h2>
                        </div>

                        <div
                            className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3"
                        >
                            <div
                                className="rounded-3xl bg-white/5 p-10 shadow-sm transition hover:bg-white/10"
                            >
                                <svg
                                    className="hi-solid hi-desktop-computer mb-5 inline-block h-12 w-12 text-blue-300"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        fill-rule="evenodd"
                                        d="M3 5a2 2 0 012-2h10a2 2 0 012 2v8a2 2 0 01-2 2h-2.22l.123.489.804.804A1 1 0 0113 18H7a1 1 0 01-.707-1.707l.804-.804L7.22 15H5a2 2 0 01-2-2V5zm5.771 7H5V5h10v7H8.771z"
                                        clip-rule="evenodd"
                                    />
                                </svg>
                                <h4 className="mb-2 text-lg font-bold text-white">
                                    1. 使用代码编辑器或可视化编辑器定制功能
                                </h4>
                                {/*<p className="text-sm leading-relaxed text-white/75">*/}
                                {/*    Vestibulum ullamcorper, odio sed rhoncus imperdiet, enim elit*/}
                                {/*    sollicitudin orci, eget dictum leo mi nec lectus. Nam commodo*/}
                                {/*    turpis id lectus scelerisque vulputate.*/}
                                {/*</p>*/}
                            </div>
                            <div
                                className="rounded-3xl bg-white/5 p-10 shadow-sm transition hover:bg-white/10"
                            >
                                <svg
                                    stroke="currentColor"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    xmlns="http://www.w3.org/2000/svg"
                                    className="hi-outline hi-cube mb-5 inline-block h-12 w-12 text-blue-300"
                                >
                                    <path
                                        stroke-linecap="round"
                                        stroke-linejoin="round"
                                        stroke-width="2"
                                        d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                                    ></path>
                                </svg>
                                <h4 className="mb-2 text-lg font-bold text-white">
                                    2. 保存并运行程序
                                </h4>
                                {/*<p className="text-sm leading-relaxed text-white/75">*/}
                                {/*    Vestibulum ullamcorper, odio sed rhoncus imperdiet, enim elit*/}
                                {/*    sollicitudin orci, eget dictum leo mi nec lectus. Nam commodo*/}
                                {/*    turpis id lectus scelerisque vulputate.*/}
                                {/*</p>*/}
                            </div>
                            <div
                                className="rounded-3xl bg-white/5 p-10 shadow-sm transition hover:bg-white/10 sm:col-span-2 lg:col-span-1"
                            >
                                <svg
                                    className="hi-solid hi-pencil mb-5 inline-block h-12 w-12 text-blue-300"
                                    fill="currentColor"
                                    viewBox="0 0 20 20"
                                    xmlns="http://www.w3.org/2000/svg"
                                >
                                    <path
                                        d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z"
                                    />
                                </svg>
                                <h4 className="mb-2 text-lg font-bold text-white">
                                    3. 查看运行结果
                                </h4>
                                {/*<p className="text-sm leading-relaxed text-white/75">*/}
                                {/*    Vestibulum ullamcorper, odio sed rhoncus imperdiet, enim elit*/}
                                {/*    sollicitudin orci, eget dictum leo mi nec lectus. Nam commodo*/}
                                {/*    turpis id lectus scelerisque vulputate.*/}
                                {/*</p>*/}
                            </div>
                        </div>
                    </div>
                </div>

                {/*<div className="bg-white">*/}
                {/*    <div*/}
                {/*        className="container mx-auto space-y-10 px-4 py-16 lg:px-8 lg:py-32 xl:max-w-4xl"*/}
                {/*    >*/}
                {/*        <div className="text-center">*/}
                {/*            <h2 className="mb-4 text-3xl font-extrabold md:text-4xl">*/}
                {/*                Choose your plan*/}
                {/*            </h2>*/}
                {/*            <h3*/}
                {/*                className="mx-auto text-lg font-medium text-gray-600 md:text-xl md:leading-relaxed lg:w-2/3"*/}
                {/*            >*/}
                {/*                Honest and affordable pricing model to help you get started*/}
                {/*                easily and trouble free.*/}
                {/*            </h3>*/}
                {/*        </div>*/}

                {/*        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-8">*/}
                {/*            <div*/}
                {/*                className="flex flex-col rounded-xl border-2 border-gray-200 bg-white"*/}
                {/*            >*/}
                {/*                <div className="grow p-5 lg:p-6">*/}
                {/*  <span*/}
                {/*      className="mb-4 inline-block rounded-full text-sm font-semibold uppercase tracking-wider text-blue-600"*/}
                {/*  >*/}
                {/*    Developer*/}
                {/*  </span>*/}
                {/*                    <div className="mb-2">*/}
                {/*                        <span className="text-3xl font-extrabold lg:text-4xl">$49</span>*/}
                {/*                        <span className="font-semibold text-gray-700">per year</span>*/}
                {/*                    </div>*/}
                {/*                    <p className="text-sm text-gray-600">*/}
                {/*                        Up to*/}
                {/*                        <span className="font-semibold">2 social networks</span> and*/}
                {/*                        <span className="font-semibold">2 automations</span>*/}
                {/*                    </p>*/}
                {/*                </div>*/}
                {/*                <div className="rounded-b-lg bg-gray-100 p-5 lg:p-6">*/}
                {/*                    <a*/}
                {/*                        href="javascript:void(0)"*/}
                {/*                        className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-gray-800 bg-gray-800 px-4 py-3 font-semibold leading-6 text-white hover:border-gray-700 hover:bg-gray-700 hover:text-white focus:outline-none focus:ring focus:ring-gray-500/25 active:border-gray-700 active:bg-gray-700 xl:w-1/2"*/}
                {/*                    >*/}
                {/*                        Get Started*/}
                {/*                    </a>*/}
                {/*                </div>*/}
                {/*            </div>*/}

                {/*            <div*/}
                {/*                className="relative flex flex-col rounded-xl border-2 border-blue-400 bg-white"*/}
                {/*            >*/}
                {/*                <div*/}
                {/*                    className="absolute right-0 top-0 flex size-10 items-center justify-center text-blue-600"*/}
                {/*                >*/}
                {/*                    <svg*/}
                {/*                        xmlns="http://www.w3.org/2000/svg"*/}
                {/*                        viewBox="0 0 24 24"*/}
                {/*                        fill="currentColor"*/}
                {/*                        data-slot="icon"*/}
                {/*                        className="hi-solid hi-bookmark inline-block size-6"*/}
                {/*                    >*/}
                {/*                        <path*/}
                {/*                            fill-rule="evenodd"*/}
                {/*                            d="M6.32 2.577a49.255 49.255 0 0 1 11.36 0c1.497.174 2.57 1.46 2.57 2.93V21a.75.75 0 0 1-1.085.67L12 18.089l-7.165 3.583A.75.75 0 0 1 3.75 21V5.507c0-1.47 1.073-2.756 2.57-2.93Z"*/}
                {/*                            clip-rule="evenodd"*/}
                {/*                        />*/}
                {/*                    </svg>*/}
                {/*                </div>*/}
                {/*                <div className="grow p-5 lg:p-6">*/}
                {/*  <span*/}
                {/*      className="mb-4 inline-flex items-center gap-1 rounded-full text-sm font-semibold uppercase tracking-wider text-blue-600"*/}
                {/*  ><span>Agency</span></span*/}
                {/*  >*/}
                {/*                    <div className="mb-2">*/}
                {/*                        <span className="text-3xl font-extrabold lg:text-4xl">$99</span>*/}
                {/*                        <span className="font-semibold text-gray-700">per year</span>*/}
                {/*                    </div>*/}
                {/*                    <p className="text-sm text-gray-600">*/}
                {/*                        Up to*/}
                {/*                        <span className="font-semibold">15 social networks</span> and*/}
                {/*                        <span className="font-semibold">50 automations</span>*/}
                {/*                    </p>*/}
                {/*                </div>*/}
                {/*                <div className="rounded-b-lg bg-blue-50 p-5 lg:p-6">*/}
                {/*                    <a*/}
                {/*                        href="javascript:void(0)"*/}
                {/*                        className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-blue-800 bg-blue-800 px-4 py-3 font-semibold leading-6 text-white hover:border-blue-700 hover:bg-blue-700 hover:text-white focus:outline-none focus:ring focus:ring-blue-500/50 active:border-blue-700 active:bg-blue-700 xl:w-1/2"*/}
                {/*                    >*/}
                {/*                        Get Started*/}
                {/*                    </a>*/}
                {/*                </div>*/}
                {/*            </div>*/}
                {/*        </div>*/}
                {/*    </div>*/}
                {/*</div>*/}

                {/*<div className="bg-gray-900">*/}
                {/*    <div className="container mx-auto px-4 lg:px-8 xl:max-w-7xl">*/}
                {/*        <div*/}
                {/*            className="grid grid-cols-1 divide-y divide-gray-800 text-center sm:grid-cols-3 sm:divide-x sm:divide-y-0"*/}
                {/*        >*/}
                {/*            <dl className="space-y-1 px-5 py-16 lg:py-32">*/}
                {/*                <dt className="text-4xl font-extrabold text-white">998k+</dt>*/}
                {/*                <dd*/}
                {/*                    className="text-sm font-semibold uppercase tracking-wide text-blue-400"*/}
                {/*                >*/}
                {/*                    Posts*/}
                {/*                </dd>*/}
                {/*            </dl>*/}
                {/*            <dl className="space-y-1 px-5 py-16 lg:py-32">*/}
                {/*                <dt className="text-4xl font-extrabold text-white">1,5k+</dt>*/}
                {/*                <dd*/}
                {/*                    className="text-sm font-semibold uppercase tracking-wide text-blue-400"*/}
                {/*                >*/}
                {/*                    Automations*/}
                {/*                </dd>*/}
                {/*            </dl>*/}
                {/*            <dl className="space-y-1 px-5 py-16 lg:py-32">*/}
                {/*                <dt className="text-4xl font-extrabold text-white">7,9k</dt>*/}
                {/*                <dd*/}
                {/*                    className="text-sm font-semibold uppercase tracking-wide text-blue-400"*/}
                {/*                >*/}
                {/*                    Dashboards*/}
                {/*                </dd>*/}
                {/*            </dl>*/}
                {/*        </div>*/}
                {/*    </div>*/}
                {/*</div>*/}

                <footer id="page-footer" className="bg-white">
                    <div
                        className="container mx-auto flex flex-col gap-6 px-4 py-16 text-center text-sm md:flex-row md:justify-between md:gap-0 md:text-left lg:px-8 lg:py-32 xl:max-w-6xl"
                    >
                        <nav className="space-x-2 sm:space-x-4">
                            <a
                                href="javascript:void(0)"
                                className="font-medium text-gray-700 hover:text-blue-500"
                            >
                                关于
                            </a>
                            <a
                                href="javascript:void(0)"
                                className="font-medium text-gray-700 hover:text-blue-500"
                            >
                                服务
                            </a>
                            {/*<a*/}
                            {/*    href="javascript:void(0)"*/}
                            {/*    className="font-medium text-gray-700 hover:text-blue-500"*/}
                            {/*>*/}
                            {/*    Privacy Policy*/}
                            {/*</a>*/}
                        </nav>
                        <div className="text-gray-500">
                            <span className="font-medium">Company</span> ©
                            <script>
                                document.write(new Date().getFullYear());
                            </script>
                        </div>
                    </div>
                </footer>
            </main>
        </div>
    );
}

export default Introduction;