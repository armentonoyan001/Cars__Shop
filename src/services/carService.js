import { supabase } from '../supabaseClient';

export const getCars = async () => {
  const { data, error } = await supabase
    .from('cars')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data;
};

export const getCarById = async (id) => {
  const { data, error } = await supabase
    .from('cars')
    .select('*')
    .eq('id', id)
    .single();
  if (error) throw error;
  return data;
};

export const createCar = async (carData) => {
  const { data, error } = await supabase
    .from('cars')
    .insert([carData])
    .select();
  if (error) throw error;
  return data[0];
};

export const updateCar = async (id, carData) => {
  const { data, error } = await supabase
    .from('cars')
    .update(carData)
    .eq('id', id)
    .select();
  if (error) throw error;
  return data[0];
};

export const deleteCar = async (id) => {
  const { error } = await supabase
    .from('cars')
    .delete()
    .eq('id', id);
  if (error) throw error;
};

export const uploadImage = async (file) => {
  const fileExt = file.name.split('.').pop();
  const fileName = `${Math.random()}.${fileExt}`;
  const filePath = `car-images/${fileName}`;

  const { error: uploadError, data } = await supabase.storage
    .from('cars')
    .upload(filePath, file);

  if (uploadError) throw uploadError;

  const { data: { publicUrl } } = supabase.storage
    .from('cars')
    .getPublicUrl(filePath);

  return publicUrl;
};

export const deleteImage = async (path) => {
  const fileName = path.split('/').pop();
  const { error } = await supabase.storage
    .from('cars')
    .remove([`car-images/${fileName}`]);
  if (error) throw error;
};
