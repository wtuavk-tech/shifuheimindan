export interface WorkerEntry {
  id: number;
  avatar: string; // URL for WeChat avatar
  name: string;   // 师傅姓名/昵称
  location: string; // 归属省市
  phone: string;    // 联系电话
  wechat: string;   // 微信号
  tags: string[];   // 标签数组
  status: string;   // 状态 (e.g., '已通过')
  remark: string;   // 备注
}

export interface PaginationState {
  currentPage: number;
  pageSize: number;
  totalItems: number;
}