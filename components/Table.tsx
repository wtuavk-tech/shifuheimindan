import React from 'react';
import { WorkerEntry } from '../types';
import { Phone, MessageSquare } from 'lucide-react';

interface TableProps {
  data: WorkerEntry[];
}

export const Table: React.FC<TableProps> = ({ data }) => {
  return (
    <div className="bg-white rounded-sm shadow-sm overflow-hidden border border-gray-200">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead className="bg-[#f7f8fa]">
            <tr>
              <th scope="col" className="px-4 py-3 text-left font-semibold text-gray-600 tracking-wide w-12">
                序号
              </th>
              <th scope="col" className="px-4 py-3 text-left font-semibold text-gray-600 tracking-wide w-20">
                微信头像
              </th>
              <th scope="col" className="px-4 py-3 text-left font-semibold text-gray-600 tracking-wide w-32">
                师傅姓名/昵称
              </th>
              <th scope="col" className="px-4 py-3 text-left font-semibold text-gray-600 tracking-wide w-40">
                归属省市
              </th>
              <th scope="col" className="px-4 py-3 text-left font-semibold text-gray-600 tracking-wide w-56">
                联系方式
              </th>
              <th scope="col" className="px-4 py-3 text-left font-semibold text-gray-600 tracking-wide w-48">
                标签
              </th>
              <th scope="col" className="px-4 py-3 text-left font-semibold text-gray-600 tracking-wide w-24">
                状态
              </th>
              <th scope="col" className="px-4 py-3 text-left font-semibold text-gray-600 tracking-wide">
                备注
              </th>
              <th scope="col" className="px-4 py-3 text-center font-semibold text-gray-600 tracking-wide w-24">
                操作
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {data.map((row, index) => (
              <tr 
                key={row.id} 
                className={`
                  ${index % 2 === 0 ? 'bg-white' : 'bg-[#f2f8ff]'} 
                  hover:bg-[#e6f1ff] transition-colors align-top
                `}
              >
                <td className="px-4 py-4 whitespace-nowrap text-gray-500">
                  {index + 1}
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  <img 
                    src={row.avatar} 
                    alt={row.name} 
                    className="w-10 h-10 rounded-full bg-gray-200 object-cover"
                  />
                </td>
                <td className="px-4 py-4 text-gray-800 font-medium">
                  {row.name}
                </td>
                <td className="px-4 py-4 text-gray-600">
                  {row.location}
                </td>
                <td className="px-4 py-4 text-gray-600 text-xs space-y-1">
                  <div className="flex items-center gap-1.5">
                    <Phone className="w-3 h-3 text-blue-400" />
                    <span>{row.phone}</span>
                  </div>
                  {row.wechat && (
                    <div className="flex items-center gap-1.5 overflow-hidden text-ellipsis w-full">
                      <MessageSquare className="w-3 h-3 text-green-400 flex-shrink-0" />
                      <span className="truncate max-w-[180px]" title={row.wechat}>{row.wechat}</span>
                    </div>
                  )}
                  {/* Secondary phone if exists in data, hardcoded for now based on mockup logic needed */}
                  {row.phone.length > 11 && (
                     <div className="flex items-center gap-1.5">
                        <Phone className="w-3 h-3 text-blue-400" />
                        <span>19767564534</span>
                     </div>
                  )}
                </td>
                <td className="px-4 py-4">
                  <div className="flex flex-wrap gap-1.5">
                    {row.tags.map((tag, i) => (
                      <span 
                        key={i} 
                        className="bg-[#E6F7FF] text-[#1890FF] px-2 py-0.5 rounded text-xs border border-[#91D5FF]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-gray-600">
                  {row.status}
                </td>
                <td className="px-4 py-4 text-gray-500 text-xs leading-relaxed max-w-xs">
                  {row.remark}
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-center">
                  <div className="flex justify-center space-x-3 text-sm">
                    <button className="text-[#FA8C16] hover:text-[#d46b08] font-normal">
                      查看
                    </button>
                    <button className="text-[#FF4D4F] hover:text-[#cf1322] font-normal">
                      删除
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};