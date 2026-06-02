export const createInquiry = async (req, res, next) => {
  try {
    res.status(201).json({ success: true, data: null, message: 'Inquiry submitted' });
  } catch (error) {
    next(error);
  }
};

export const getInquiries = async (req, res, next) => {
  try {
    res.json({ success: true, data: [], message: 'Inquiries fetched' });
  } catch (error) {
    next(error);
  }
};

export const getInquiryById = async (req, res, next) => {
  try {
    res.json({ success: true, data: null, message: 'Inquiry fetched' });
  } catch (error) {
    next(error);
  }
};

export const updateInquiryStatus = async (req, res, next) => {
  try {
    res.json({ success: true, data: null, message: 'Status updated' });
  } catch (error) {
    next(error);
  }
};

export const updateInquiryNotes = async (req, res, next) => {
  try {
    res.json({ success: true, data: null, message: 'Notes updated' });
  } catch (error) {
    next(error);
  }
};
