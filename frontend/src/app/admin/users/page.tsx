'use client';

import React, { useEffect, useState } from 'react';
import { useUsers } from '../../../hooks/useUsers';
import {
  Search,
  X,
  Edit2,
  Trash2,
  KeyRound,
  Loader2,
  UserPlus,
  ArrowLeft,
  AlertCircle,
  CheckCircle2,
  Phone,
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import Link from 'next/link';
import styles from './users.module.css';
import { usersService } from '../../../services/users.service';
import { SidebarLayout } from '@/components/layout/SidebarLayout';
import { toast } from 'sonner';

const userSchema = z.object({
  username: z.string().min(3, 'Tên đăng nhập phải ít nhất 3 ký tự'),
  password: z
    .string()
    .min(8, 'Mật khẩu phải ít nhất 8 ký tự')
    .optional()
    .or(z.literal('')),
  full_name: z.string().min(1, 'Họ tên là bắt buộc'),
  phone: z.string().min(10, 'Số điện thoại không hợp lệ'),
  employee_id: z.string().optional(),
  role: z.enum(['admin', 'employee']),
});

type UserFormData = z.infer<typeof userSchema>;

export default function UsersPage() {
  const { data, loading, error, fetchUsers, createUser } = useUsers();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<any>(null);

  const [deleteConfirm, setDeleteConfirm] = useState<{
    id: string;
    username: string;
  } | null>(null);
  const [resetPwdModal, setResetPwdModal] = useState<{
    id: string;
    username: string;
  } | null>(null);

  // Reset password form state
  const [resetPwdData, setResetPwdData] = useState({
    newPassword: '',
    confirmPassword: '',
  });

  // Action states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UserFormData>({
    resolver: zodResolver(userSchema),
    defaultValues: { role: 'employee' },
  });

  useEffect(() => {
    fetchUsers(page, search);
  }, [page, search, fetchUsers]);

  // Success message timer
  useEffect(() => {
    if (successMsg) {
      const timer = setTimeout(() => setSuccessMsg(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [successMsg]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    fetchUsers(1, search);
  };

  const openCreateModal = () => {
    setEditingUser(null);
    reset({
      username: '',
      password: '',
      full_name: '',
      phone: '',
      employee_id: '',
      role: 'employee',
    });
    setActionError(null);
    setIsModalOpen(true);
  };

  const openEditModal = (user: any) => {
    setEditingUser(user);
    reset({
      username: user.username,
      full_name: user.full_name || '',
      phone: user.phone || '',
      employee_id: user.employee_id || '',
      role: user.role as any,
      password: '',
    });
    setActionError(null);
    setIsModalOpen(true);
  };

  const onSubmitUser = async (formData: UserFormData) => {
    setIsSubmitting(true);
    setActionError(null);
    try {
      if (editingUser) {
        const { password, ...updateData } = formData;
        const finalData = password ? formData : updateData;
        await usersService.updateUser(editingUser.id, finalData);
        setSuccessMsg('Cập nhật nhân viên thành công!');
      } else {
        await createUser(formData as any);
        setSuccessMsg('Thêm nhân viên mới thành công!');
      }
      setIsModalOpen(false);
      fetchUsers(page, search);
    } catch (err: any) {
      setActionError(
        err.response?.data?.message || err.message || 'Thao tác thất bại',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const onConfirmDelete = async () => {
    if (!deleteConfirm) return;
    setIsSubmitting(true);
    try {
      await usersService.deleteUser(deleteConfirm.id);
      setSuccessMsg(`Đã xóa tài khoản ${deleteConfirm.username}`);
      setDeleteConfirm(null);
      fetchUsers(page, search);
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Không thể xóa người dùng');
    } finally {
      setIsSubmitting(false);
    }
  };

  const onConfirmResetPwd = async () => {
    if (!resetPwdModal) return;
    if (resetPwdData.newPassword.length < 8) {
      setActionError('Mật khẩu phải dài ít nhất 8 ký tự');
      return;
    }
    if (resetPwdData.newPassword !== resetPwdData.confirmPassword) {
      setActionError('Mật khẩu xác nhận không khớp');
      return;
    }
    setIsSubmitting(true);
    try {
      await usersService.resetPassword(
        resetPwdModal.id,
        resetPwdData.newPassword,
      );
      setSuccessMsg(`Đã đặt lại mật khẩu cho ${resetPwdModal.username}`);
      setResetPwdModal(null);
      setResetPwdData({ newPassword: '', confirmPassword: '' });
    } catch (err: any) {
      setActionError(
        err.response?.data?.message || 'Không thể đặt lại mật khẩu',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SidebarLayout>
      <div className={styles.usersContainer} data-testid="users-page">
        {/* Header */}
        <div className={styles.header}>
          <div className="flex items-center gap-6">
            <h1 className={styles.title}>
              <span className={styles.gradientText}>Nexus</span> Quản Lý Nhân
              Viên
            </h1>
          </div>
          <button onClick={openCreateModal} className={styles.button}>
            <UserPlus className="w-5 h-5" />
            Thêm Nhân Viên
          </button>
        </div>

        <div className={`glass-panel ${styles.tablePanel}`}>
          {/* Search & Feedback */}
          <div className={styles.controls}>
            <div className="flex flex-col gap-4 w-full">
              <form onSubmit={handleSearch} className="flex gap-4 w-full">
                <div className={styles.searchWrapper}>
                  <Search className={styles.searchIcon} />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Tìm tên, tài khoản, mã NV..."
                    className={`${styles.input} ${styles.inputWithIcon}`}
                  />
                </div>
                <button type="submit" className={styles.button}>
                  Tìm kiếm
                </button>
              </form>

              {successMsg && (
                <div className="bg-emerald-50 text-emerald-600 p-4 rounded-xl border border-emerald-100 flex items-center gap-3 animate-in fade-in slide-in-from-top-2">
                  <CheckCircle2 className="w-5 h-5" />
                  <span className="font-medium">{successMsg}</span>
                </div>
              )}
            </div>
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-100 mb-6 flex items-center gap-3">
              <AlertCircle className="w-5 h-5" />
              {error}
            </div>
          )}

          {/* Table */}
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Tài khoản</th>
                  <th>Họ và tên</th>
                  <th>Số điện thoại</th>
                  <th>Mã NV</th>
                  <th>Vai trò</th>
                  <th style={{ textAlign: 'right' }}>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td
                      colSpan={6}
                      style={{ textAlign: 'center', padding: '6rem' }}
                    >
                      <Loader2 className="w-10 h-10 animate-spin text-indigo-500 mx-auto mb-2" />
                      <span className="text-gray-500 font-medium">
                        Đang tải danh sách...
                      </span>
                    </td>
                  </tr>
                ) : data?.data.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      style={{
                        textAlign: 'center',
                        padding: '6rem',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      Không có dữ liệu.
                    </td>
                  </tr>
                ) : (
                  data?.data.map((user) => (
                    <tr key={user.id}>
                      <td className="font-bold text-gray-900">
                        {user.username}
                      </td>
                      <td className="text-gray-600">{user.full_name || '-'}</td>
                      <td>
                        <div className="flex items-center gap-2 text-gray-600">
                          <Phone className="w-3.5 h-3.5 opacity-40" />
                          <span>{user.phone || '-'}</span>
                        </div>
                      </td>
                      <td>
                        <span className="bg-gray-100 px-3 py-1 rounded-full text-xs font-bold text-gray-500">
                          {user.employee_id || 'N/A'}
                        </span>
                      </td>
                      <td>
                        <span
                          className={`${user.role === 'admin' ? 'bg-indigo-100 text-indigo-700' : 'bg-emerald-100 text-emerald-700'} px-3 py-1 rounded-full text-xs font-bold`}
                        >
                          {user.role === 'admin'
                            ? 'QUẢN TRỊ VIÊN'
                            : 'NHÂN VIÊN'}
                        </span>
                      </td>
                      <td>
                        <div
                          className={styles.actions}
                          style={{ justifyContent: 'flex-end' }}
                        >
                          <button
                            onClick={() => openEditModal(user)}
                            className={styles.actionButton}
                            title="Sửa"
                          >
                            <Edit2 className="w-4 h-4 text-indigo-500" />
                          </button>
                          <button
                            onClick={() =>
                              setResetPwdModal({
                                id: user.id,
                                username: user.username,
                              })
                            }
                            className={styles.actionButton}
                            title="Đổi mật khẩu"
                          >
                            <KeyRound className="w-4 h-4 text-amber-500" />
                          </button>
                          <button
                            onClick={() =>
                              setDeleteConfirm({
                                id: user.id,
                                username: user.username,
                              })
                            }
                            className={`${styles.actionButton} ${user.role === 'admin' ? 'opacity-20 cursor-not-allowed' : ''}`}
                            disabled={user.role === 'admin'}
                            title="Xóa"
                          >
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className={styles.pagination}>
            <div className={styles.pageInfo}>
              Trang{' '}
              <span className="font-bold text-indigo-600">
                {data?.meta.page || 1}
              </span>{' '}
              / {data?.meta.pageCount || 1}
            </div>
            <div className={styles.paginationButtons}>
              <button
                disabled={!data?.meta.hasPreviousPage}
                onClick={() => setPage((p) => p - 1)}
                className={`${styles.button} ${styles.buttonSecondary}`}
              >
                Trang trước
              </button>
              <button
                disabled={!data?.meta.hasNextPage}
                onClick={() => setPage((p) => p + 1)}
                className={`${styles.button} ${styles.buttonSecondary}`}
              >
                Trang sau
              </button>
            </div>
          </div>
        </div>

        {/* Main Modal (Create/Edit) */}
        {isModalOpen && (
          <div className={styles.modalOverlay}>
            <div className={`glass-panel ${styles.modal}`}>
              <div className={styles.modalHeader}>
                <h2 className={styles.modalTitle}>
                  {editingUser ? 'Cập Nhật Nhân Viên' : 'Thêm Nhân Viên Mới'}
                </h2>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className={styles.closeButton}
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <form onSubmit={handleSubmit(onSubmitUser)}>
                {actionError && (
                  <div className="bg-red-50 text-red-600 p-3 rounded-xl text-sm mb-4 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4" />
                    {actionError}
                  </div>
                )}
                <div className={styles.formGroup}>
                  <label className={styles.label}>Tên đăng nhập *</label>
                  <input
                    {...register('username')}
                    className={styles.input}
                    disabled={!!editingUser}
                  />
                  {errors.username && (
                    <p className={styles.errorText}>
                      {errors.username.message}
                    </p>
                  )}
                </div>
                {!editingUser && (
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Mật khẩu *</label>
                    <input
                      type="password"
                      {...register('password')}
                      className={styles.input}
                    />
                    {errors.password && (
                      <p className={styles.errorText}>
                        {errors.password.message}
                      </p>
                    )}
                  </div>
                )}
                <div className={styles.formGroup}>
                  <label className={styles.label}>Họ và tên *</label>
                  <input {...register('full_name')} className={styles.input} />
                  {errors.full_name && (
                    <p className={styles.errorText}>
                      {errors.full_name.message}
                    </p>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Số điện thoại *</label>
                    <input {...register('phone')} className={styles.input} />
                    {errors.phone && (
                      <p className={styles.errorText}>{errors.phone.message}</p>
                    )}
                  </div>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Mã nhân viên</label>
                    <input
                      {...register('employee_id')}
                      className={styles.input}
                    />
                  </div>
                </div>
                <div className={styles.formGroup}>
                  <label className={styles.label}>Vai trò</label>
                  <select {...register('role')} className={styles.input}>
                    <option value="employee">Nhân viên</option>
                    <option value="admin">Quản trị viên</option>
                  </select>
                </div>
                <div className={styles.modalActions}>
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className={`${styles.button} ${styles.buttonSecondary}`}
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={styles.button}
                  >
                    {isSubmitting && (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    )}
                    {editingUser ? 'Lưu' : 'Tạo'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {deleteConfirm && (
          <div className={styles.modalOverlay}>
            <div
              className={`glass-panel ${styles.modal}`}
              style={{ maxWidth: '400px' }}
            >
              <h2 className={styles.modalTitle}>Xác Nhận Xóa</h2>
              <p className="my-4 text-gray-600">
                Bạn có chắc chắn muốn xóa vĩnh viễn tài khoản{' '}
                <strong>{deleteConfirm.username}</strong>?
              </p>
              <div className={styles.modalActions}>
                <button
                  onClick={() => setDeleteConfirm(null)}
                  className={`${styles.button} ${styles.buttonSecondary}`}
                >
                  Hủy
                </button>
                <button
                  onClick={onConfirmDelete}
                  disabled={isSubmitting}
                  className={`${styles.button} ${styles.dangerButton}`}
                >
                  {isSubmitting ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Trash2 className="w-4 h-4" />
                  )}{' '}
                  Xóa ngay
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Reset Password Modal */}
        {resetPwdModal && (
          <div className={styles.modalOverlay}>
            <div
              className={`glass-panel ${styles.modal}`}
              style={{ maxWidth: '400px' }}
            >
              <div className={styles.modalHeader}>
                <h2 className={styles.modalTitle}>Đặt Lại Mật Khẩu</h2>
                <button
                  onClick={() => {
                    setResetPwdModal(null);
                    setActionError(null);
                  }}
                  className={styles.closeButton}
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <p className="mb-4 text-gray-600 text-sm">
                Đặt mật khẩu mới cho tài khoản:{' '}
                <strong>{resetPwdModal.username}</strong>
              </p>

              {actionError && (
                <div className="bg-red-50 text-red-600 p-3 rounded-xl text-xs mb-4 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" />
                  {actionError}
                </div>
              )}

              <div className={styles.formGroup}>
                <label className={styles.label}>Mật khẩu mới</label>
                <input
                  type="password"
                  value={resetPwdData.newPassword}
                  onChange={(e) => {
                    setResetPwdData((prev) => ({
                      ...prev,
                      newPassword: e.target.value,
                    }));
                    setActionError(null);
                  }}
                  className={styles.input}
                  placeholder="••••••••"
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.label}>Xác nhận mật khẩu</label>
                <input
                  type="password"
                  value={resetPwdData.confirmPassword}
                  onChange={(e) => {
                    setResetPwdData((prev) => ({
                      ...prev,
                      confirmPassword: e.target.value,
                    }));
                    setActionError(null);
                  }}
                  className={styles.input}
                  placeholder="••••••••"
                />
              </div>

              <div className={styles.modalActions}>
                <button
                  onClick={() => {
                    setResetPwdModal(null);
                    setActionError(null);
                  }}
                  className={`${styles.button} ${styles.buttonSecondary}`}
                >
                  Hủy
                </button>
                <button
                  onClick={onConfirmResetPwd}
                  disabled={isSubmitting}
                  className={styles.button}
                >
                  {isSubmitting ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <KeyRound className="w-4 h-4" />
                  )}{' '}
                  Cập nhật
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </SidebarLayout>
  );
}
